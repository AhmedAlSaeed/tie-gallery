var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import type { definition } from '../Reef';
import type { ResolvedStep } from '@tiekit/form/adapter';
import { artOf } from '../../plugins/step-art';
import { GAUGE_TICKS, type Station } from './data';
import { gaugeTopOf } from './logic';

export interface ReefGaugeProps {
  readonly stepIndex: number;
  readonly steps: readonly ResolvedStep[];
}

export function ReefGauge(props: ReefGaugeProps): JSX.Element {
  const depthOf = (step: ResolvedStep | undefined): number => artOf<Station>(step)?.depth ?? 0;
  const depth = (): number => depthOf(props.steps[props.stepIndex]);
  const gaugeTop = (): number => gaugeTopOf(depth());
  return (
    <div class="reef-gauge" aria-label="Dive plan depth gauge">
      <span class="reef-gauge-title">DEPTH</span>
      <div class="reef-gauge-scale">
        <div class="reef-gauge-ruler" aria-hidden="true">
          <For each={GAUGE_TICKS}>
            {(tick) => <span class="reef-gauge-tick" style={{ top: \`\${(tick / 40) * 100}%\` }} />}
          </For>
        </div>
        <div class="reef-gauge-progress" style={{ height: \`\${gaugeTop()}%\` }} />
        <div class="reef-gauge-marker" style={{ top: \`\${gaugeTop()}%\` }}>
          <svg viewBox="0 0 34 22" aria-hidden="true">
            <circle cx="17" cy="11" r="9" fill="#6fe3d5" opacity=".16" />
            <path
              d="M6 12 C 11 6 19 5 26 10 C 28 12 30 13 32 13"
              fill="none"
              stroke="#a9f2e9"
              stroke-width="1.7"
              stroke-linecap="round"
            />
            <path d="M6 12 L2 9 L3 14 Z" fill="#a9f2e9" />
            <circle cx="26" cy="9" r="2.2" fill="#e7fff9" />
          </svg>
        </div>
        <ol class="reef-gauge-stops">
          <For each={props.steps}>
            {(step, index) => (
              <li
                aria-current={index() === props.stepIndex ? 'step' : undefined}
                class={
                  index() === props.stepIndex
                    ? 'reef-gauge-stop is-current'
                    : index() < props.stepIndex
                      ? 'reef-gauge-stop is-done'
                      : 'reef-gauge-stop'
                }
                style={{ top: \`\${gaugeTopOf(depthOf(step))}%\` }}
              >
                <span class="reef-gauge-stop-name">{artOf<Station>(step)?.name}</span>
                <span class="reef-gauge-stop-depth">{depthOf(step)} m</span>
              </li>
            )}
          </For>
        </ol>
      </div>
      <div class="reef-gauge-readout" aria-live="polite">
        <span>Station {props.stepIndex + 1}</span>
        <strong>-{depth()} m</strong>
      </div>
    </div>
  );
}

export interface ReefReceiptProps {
  readonly held: InferActionResult<typeof definition, 'log'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}

export function ReefReceipt(props: ReefReceiptProps): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="reef-receipt"
      role="group"
      aria-labelledby="reef-done-kicker reef-done-title"
    >
      <div id="reef-done-kicker" class="reef-receipt-head">
        <span>Reef Log · Expedition 07</span>
        <span class="reef-receipt-badge">Logged</span>
      </div>
      <p class="reef-receipt-kicker">Dive site</p>
      <h4 id="reef-done-title" class="reef-receipt-site">
        {props.held.site.name}
      </h4>
      <p class="reef-receipt-meta">
        {props.held.site.area} · {props.held.site.temp} · {props.held.site.visibility} visibility
      </p>
      <dl class="reef-receipt-grid">
        <div>
          <dt>Diver</dt>
          <dd>{props.held.diver}</dd>
        </div>
        <div>
          <dt>Buddy</dt>
          <dd>{props.held.buddy}</dd>
        </div>
        <div>
          <dt>Max depth</dt>
          <dd>-{props.held.depth} m</dd>
        </div>
        <div>
          <dt>Habitat</dt>
          <dd>{props.held.habitat}</dd>
        </div>
      </dl>
      <Show when={props.held.notes.length > 0}>
        <blockquote class="reef-receipt-note">“{props.held.notes}”</blockquote>
      </Show>
      <div class="reef-receipt-code">
        <div>
          <span>Log number</span>
          <strong>{props.held.code}</strong>
        </div>
        <span class="reef-receipt-foam" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <p class="reef-receipt-mail">Contact · {props.held.email}</p>
      <button type="button" class="reef-again" onClick={props.onReset}>
        Plan another dive
      </button>
    </div>
  );
}
`;export{e as default};