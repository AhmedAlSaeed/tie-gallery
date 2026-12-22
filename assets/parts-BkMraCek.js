var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { InferActionResult } from '@tiekit/form';
import { injectForm } from '@tiekit/form-solid';
import { JOIN } from './token';
import type { registration } from '../Join';
import { ArrowRight, RibbonArt } from './art';
import { ROLES, type Role } from './data';
import { passDates, passLabelOf } from './logic';

export function JoinRoles(props: { readonly role: Role; readonly onChange: (role: Role) => void }) {
  return (
    <div class="jnf-roles" role="group" aria-label="View registration as">
      <For each={ROLES}>
        {(item) => (
          <button
            type="button"
            class={props.role === item.id ? 'jnf-role is-on' : 'jnf-role'}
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

export function JoinSubmit(props: {
  readonly action: 'register' | 'checkIn';
  readonly label: string;
}) {
  const live = injectForm(JOIN);
  const state = () => live.actions[props.action];
  const label = () =>
    props.action === 'register'
      ? \`Reserve \${passLabelOf(live.value.pass() ?? 'full').toLowerCase()} pass\`
      : props.label;
  return (
    <Show
      when={state()?.allowed !== false}
      fallback={
        <p role="status" class="jnf-locked">
          This view cannot {props.action} a ticket.
        </p>
      }
    >
      <button class="jnf-submit" type="submit" disabled={state()?.pending}>
        <span>{label()}</span>
        <ArrowRight />
      </button>
    </Show>
  );
}

export function JoinPoster() {
  return (
    <div class="jnf-poster">
      <div class="jnf-poster-top">
        <span>International Design Conference</span>
        <span>Fourth Edition · 2027</span>
      </div>
      <h2 id="jnf-title" class="jnf-wordmark">
        <span>Forma</span>
        <span class="jnf-year">27</span>
      </h2>
      <RibbonArt />
      <div class="jnf-poster-meta">
        <div>
          <span>Dates</span>
          <p>14—16 Oct 2027</p>
        </div>
        <div>
          <span>Location</span>
          <p>Kunsthalle, Basel</p>
        </div>
        <div class="jnf-meta-note">
          <span>Type / Form / System</span>
          <p>
            Twelve studios.
            <br />
            One city.
          </p>
        </div>
      </div>
      <div class="jnf-poster-rule" aria-hidden="true">
        <span>F27</span>
        <span>FORMA / BASEL</span>
        <span>04</span>
      </div>
    </div>
  );
}

export function JoinTicket(props: {
  readonly ticket: InferActionResult<typeof registration, 'register'>;
  readonly served: { readonly email?: string | undefined };
  readonly role: Role;
  readonly onReset: () => void;
}) {
  return (
    <div class="jnf-ticket" role="status" aria-live="polite">
      <div class="jnf-ticket-head">
        <span>Forma 27 · Admission</span>
        <span>{props.ticket.status === 'checked-in' ? 'Checked in' : 'Confirmed'}</span>
      </div>
      <p class="jnf-ticket-kicker">Ticket holder</p>
      <p class="jnf-ticket-name">{props.ticket.record.name}</p>
      <div class="jnf-ticket-grid">
        <div>
          <span>Pass</span>
          <strong>{passLabelOf(props.ticket.record.pass)}</strong>
        </div>
        <div>
          <span>Dates</span>
          <strong>{passDates(props.ticket.record.pass)}</strong>
        </div>
        <div>
          <span>Venue</span>
          <strong>Kunsthalle Basel</strong>
        </div>
      </div>
      <div class="jnf-ticket-code">
        <div>
          <span>Ticket number</span>
          <strong>{props.ticket.code}</strong>
        </div>
        <div class="jnf-barcode" aria-hidden="true" />
      </div>
      <p class="jnf-ticket-mail">Email · {props.served.email ?? 'Withheld'}</p>
      <p class="jnf-served">Served to the {props.role} by pruneFor</p>
      <button class="jnf-again" type="button" onClick={() => props.onReset()}>
        Register another guest
      </button>
    </div>
  );
}
`;export{e as default};