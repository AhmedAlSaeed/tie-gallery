var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import { injectForm } from '@tiekit/form-solid';
import { BRIEF } from './token';
import { ArrowRight, BriefDiagram } from './art';
import { BUDGETS, ROLES, TIMELINES, type Receipt, type Role } from './data';
import { labelFor } from './logic';

export function BriefRoles(props: {
  readonly role: Role;
  readonly onChange: (role: Role) => void;
}) {
  return (
    <div class="brf-roles" role="group" aria-label="View the brief as">
      <span class="brf-index">View as</span>
      <For each={ROLES}>
        {(item) => (
          <button
            type="button"
            class={props.role === item.id ? 'brf-role is-on' : 'brf-role'}
            aria-pressed={props.role === item.id ? 'true' : 'false'}
            title={item.note}
            onClick={() => props.onChange(item.id)}
          >
            {item.label}
          </button>
        )}
      </For>
    </div>
  );
}

export function BriefSubmit(props: {
  readonly action: 'send' | 'approve';
  readonly label: string;
}) {
  const live = injectForm(BRIEF);
  const state = () => live.actions[props.action];
  return (
    <div class="brf-submit-row">
      <Show
        when={state()?.allowed !== false}
        fallback={
          <p role="status" class="brf-locked">
            This view cannot {props.action} a brief.
          </p>
        }
      >
        <button class="brf-submit" type="submit" disabled={state()?.pending}>
          <span>{props.label}</span>
          <ArrowRight />
        </button>
        <p>Demo form. Your brief stays on this page.</p>
      </Show>
    </div>
  );
}

export function BriefIntro() {
  return (
    <div class="brf-heading">
      <h3>Start with the essentials</h3>
      <p>Six fields, no deck required. The useful details only.</p>
    </div>
  );
}

export function BriefPanelHead() {
  return (
    <div class="brf-panel-head">
      <span>Studio brief</span>
      <span class="brf-rule" aria-hidden="true" />
      <span>Ref. 01</span>
    </div>
  );
}

export function BriefPanelFoot() {
  return (
    <div class="brf-panel-foot" aria-hidden="true">
      <span>Outline Studio / Basel</span>
      <span>hello@outline.studio</span>
    </div>
  );
}

export function BriefAside() {
  return (
    <div class="brf-left">
      <div class="brf-left-top">
        <span class="brf-logo">
          <i aria-hidden="true">O</i>
          Outline Studio
        </span>
        <span>Independent design practice</span>
      </div>

      <div class="brf-hero">
        <span class="brf-index">Form 01 / 2027</span>
        <h2 id="brf-title" class="brf-title">
          <span>Project</span>
          <span>
            Brief<span class="brf-slash">/</span>
          </span>
        </h2>
        <BriefDiagram />
      </div>

      <div class="brf-left-copy">
        <p>
          Tell us what you are making, who it is for and when it needs to exist. We reply with a
          point of view, a shape for the work and a clear next step in two working days.
        </p>
        <div class="brf-left-meta">
          <div>
            <span>Studio</span>
            <strong>Outline, Basel</strong>
          </div>
          <div>
            <span>Response</span>
            <strong>Within 48 hours</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BriefReceipt(props: {
  readonly receipt: Receipt;
  readonly served: Partial<Receipt['record']>;
  readonly role: Role;
  readonly onReset: () => void;
}) {
  return (
    <div class="brf-receipt" role="status" aria-live="polite">
      <div class="brf-receipt-top">
        <span class="brf-receipt-mark" aria-hidden="true">
          ✓
        </span>
        <div>
          <span class="brf-index">
            {props.receipt.status === 'approved' ? 'Brief approved' : 'Brief logged'}
          </span>
          <h3>{props.receipt.title}</h3>
        </div>
      </div>
      <p class="brf-receipt-lede">
        Thanks — this is a local preview of what Outline would receive. Nothing was sent.
      </p>
      <div class="brf-receipt-grid">
        <div>
          <span>Reference</span>
          <strong>{props.receipt.ref}</strong>
        </div>
        <div>
          <span>Team</span>
          <strong>{props.receipt.company}</strong>
        </div>
        <div>
          <span>Budget</span>
          <strong>
            {props.served.budget ? labelFor(BUDGETS, props.served.budget) : 'Withheld'}
          </strong>
        </div>
        <div>
          <span>Timeline</span>
          <strong>{labelFor(TIMELINES, props.receipt.timeline)}</strong>
        </div>
        <div class="brf-span">
          <span>Contact</span>
          <strong>{props.served.email ?? 'Withheld'}</strong>
        </div>
      </div>
      <div class="brf-receipt-services">
        <span>Scope</span>
        <div>
          <For each={props.receipt.services}>{(item) => <span>{item}</span>}</For>
        </div>
      </div>
      <details class="brf-served" open>
        <summary>Served to the {props.role} by pruneFor</summary>
        <pre>{JSON.stringify(props.served, null, 2)}</pre>
      </details>
      <button class="brf-again" type="button" onClick={() => props.onReset()}>
        Start another brief
      </button>
    </div>
  );
}
`;export{e as default};