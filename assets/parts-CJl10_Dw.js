var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Booking } from './data';

export function ReservationIntro(): JSX.Element {
  return (
    <>
      <div class="rsv-panel-head">
        <span>Reservations</span>
        <span>Summer table · June 2027</span>
      </div>
      <div class="rsv-intro">
        <h3>Reserve a table</h3>
        <p>We hold each table for fifteen minutes. Tell us a little about the evening.</p>
      </div>
    </>
  );
}

export function BookingConfirm(props: {
  readonly held: Booking;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="rsv-confirm"
      role="group"
      aria-labelledby="rsv-done-kicker rsv-done-title"
    >
      <div class="rsv-confirm-head">
        <span>Maison Verre</span>
        <span id="rsv-done-kicker">Table held</span>
      </div>
      <span class="rsv-kicker">Your request</span>
      <h3 id="rsv-done-title">{props.held.name.split(' ')[0]}, the table is yours.</h3>
      <p>
        A demo confirmation is ready for {props.held.email}. We look forward to cooking for you.
      </p>
      <div class="rsv-receipt">
        <div>
          <span>Evening</span>
          <strong>
            {props.held.date.weekday} {props.held.date.day} {props.held.date.month}
          </strong>
        </div>
        <div>
          <span>Time</span>
          <strong>{props.held.time.label}</strong>
        </div>
        <div>
          <span>Guests</span>
          <strong>{props.held.party}</strong>
        </div>
        <div>
          <span>Seating</span>
          <strong>{props.held.seating.label}</strong>
        </div>
      </div>
      <Show when={props.held.notes}>
        {(text) => (
          <div class="rsv-confirm-notes">
            <span>Notes</span>
            <p>{text()}</p>
          </div>
        )}
      </Show>
      <div class="rsv-confirm-code">
        <span>Reference</span>
        <strong>{props.held.code}</strong>
      </div>
      <button class="rsv-again" type="button" onClick={props.onReset}>
        Book another evening
      </button>
    </div>
  );
}
`;export{e as default};