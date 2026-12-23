var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';
import type { Ticket } from './data';
import { formatDate, money } from './logic';

type OrbitTicketProps = {
  readonly ticket: Ticket;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
};

export function OrbitHead(): JSX.Element {
  return (
    <header class="orbit-head">
      <span class="orbit-kicker">PASSENGER MANIFEST / VESSEL 09</span>
      <h2 id="orbit-title">Book a passage beyond the belt.</h2>
      <p>Choose a glowing stop on the chart, pick your berth, and we chart the transit.</p>
    </header>
  );
}

export function OrbitTicket(props: OrbitTicketProps): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="orbit-ticket"
      role="group"
      aria-labelledby="orbit-done-kicker orbit-title"
    >
      <span id="orbit-done-kicker" class="orbit-kicker">
        BOARDING PASS / CONFIRMED
      </span>
      <h2 id="orbit-title">You are cleared for departure.</h2>
      <div class="orbit-ticket-card">
        <div class="orbit-ticket-top">
          <div>
            <span class="orbit-art-key">PASSENGER</span>
            <strong>{props.ticket.traveler}</strong>
          </div>
          <div>
            <span class="orbit-art-key">DESTINATION</span>
            <strong style={{ color: props.ticket.destination.color }}>
              {props.ticket.destination.name}
            </strong>
          </div>
        </div>
        <div class="orbit-ticket-route">
          <span>KST</span>
          <span class="orbit-ticket-line" />
          <span class="orbit-ticket-ship">▲</span>
          <span class="orbit-ticket-line" />
          <span>{props.ticket.destination.id.slice(0, 3).toUpperCase()}</span>
        </div>
        <div class="orbit-ticket-grid">
          <div>
            <span class="orbit-art-key">LAUNCH</span>
            <strong>{formatDate(props.ticket.date)}</strong>
          </div>
          <div>
            <span class="orbit-art-key">CABIN</span>
            <strong>{props.ticket.cabin.name}</strong>
          </div>
          <div>
            <span class="orbit-art-key">SEATS</span>
            <strong>{props.ticket.passengers}</strong>
          </div>
          <div>
            <span class="orbit-art-key">TRANSIT</span>
            <strong>{props.ticket.destination.days} days</strong>
          </div>
          <div>
            <span class="orbit-art-key">TOTAL</span>
            <strong>{money(props.ticket.total)}</strong>
          </div>
          <div>
            <span class="orbit-art-key">RECORD</span>
            <strong>{props.ticket.code}</strong>
          </div>
        </div>
      </div>
      <p class="orbit-ticket-note">
        Present this record at Kestrel Hub, ring 4. Boarding opens 6 hours before the window.
      </p>
      <button type="button" class="orbit-submit orbit-again" onClick={props.onReset}>
        Plan another voyage
      </button>
    </div>
  );
}
`;export{e as default};