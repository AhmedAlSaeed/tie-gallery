var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, For, onSettled, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { barsOf, type billOf, type Ticket } from './logic';

const plural = (count: number, word: string): string => \`\${count} \${word}\${count === 1 ? '' : 's'}\`;

export function CinemaMachine(props: {
  readonly bill: ReturnType<typeof billOf>;
  readonly time: string;
  readonly pending: boolean;
}): JSX.Element {
  return (
    <div class="velvet-machine">
      <i class="velvet-slot" aria-hidden="true" />
      <output class="velvet-readout">
        <span>
          <b>{plural(props.bill.seats, 'seat')}</b> {props.time}
        </span>
        <strong>\${props.bill.total}</strong>
        <small>
          {props.bill.seats === 0
            ? 'Pick a seat to begin'
            : \`\${plural(props.bill.adults, 'adult')}, \${plural(props.bill.juniors, 'junior')}, snacks $\${props.bill.snacks}\`}
        </small>
      </output>
      <button type="submit" class="velvet-print" disabled={props.pending}>
        {props.bill.seats > 1 ? 'Print tickets' : 'Print ticket'}
      </button>
    </div>
  );
}

const Comet = () => (
  <svg viewBox="0 0 200 120" aria-hidden="true" class="velvet-ticket-comet">
    <For each={[0, 1, 2, 3, 4, 5, 6, 7, 8]}>
      {(i) => (
        <path
          d={\`M\${46 + i * 2} \${84 - i * 3}Q\${110 + i * 3} \${44 + i * 5} 200 \${-6 + i * 12}\`}
          fill="none"
          stroke="currentColor"
          stroke-width={2.6 - i * 0.22}
          opacity={0.75 - i * 0.05}
        />
      )}
    </For>
    <circle cx="44" cy="84" r="17" fill="currentColor" />
    <circle
      cx="44"
      cy="84"
      r="24"
      fill="none"
      stroke="currentColor"
      stroke-dasharray="1 5"
      stroke-width="3"
    />
  </svg>
);

export function CinemaTicket(props: {
  readonly ticket: Ticket;
  readonly onAgain: () => void;
}): JSX.Element {
  const [pull, setPull] = createSignal(0);
  const [held, setHeld] = createSignal(false);
  const [torn, setTorn] = createSignal(false);
  let start = 0;
  let tearButton: HTMLButtonElement | undefined;
  let againButton: HTMLButtonElement | undefined;
  onSettled(() => tearButton?.focus({ preventScroll: true }));
  const tear = (): void => {
    if (torn()) return;
    setHeld(false);
    setTorn(true);
    queueMicrotask(() => againButton?.focus({ preventScroll: true }));
  };
  const drag = (event: PointerEvent): void => {
    if (!held()) return;
    const next = Math.min(1, Math.max(0, (event.clientX - start) / 130));
    setPull(next);
    if (next >= 0.92) tear();
  };
  const release = (): void => {
    if (!held()) return;
    setHeld(false);
    setPull(0);
  };
  return (
    <div class="velvet-booking" data-torn={torn() ? 'true' : 'false'}>
      <div
        class="velvet-ticket"
        data-held={held() ? 'true' : 'false'}
        style={{ '--pull': String(torn() ? 1 : pull()) }}
      >
        <article class="velvet-stay">
          <Comet />
          <header>Screen 3 · {props.ticket.session} show</header>
          <h3>{props.ticket.film}</h3>
          <dl>
            <div>
              <dt>Starts</dt>
              <dd>{props.ticket.time}</dd>
            </div>
            <div class="velvet-ticket-seats">
              <dt>{props.ticket.seats.length === 1 ? 'Seat' : 'Seats'}</dt>
              <dd>{props.ticket.seats.join(' ')}</dd>
            </div>
            <div>
              <dt>Paid</dt>
              <dd>\${props.ticket.total}</dd>
            </div>
          </dl>
        </article>
        <div
          class="velvet-stub"
          onPointerDown={(event) => {
            if (torn()) return;
            start = event.clientX;
            setHeld(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={drag}
          onPointerUp={release}
          onPointerCancel={release}
        >
          <strong>
            <small>Admit</small> {props.ticket.seats.length}
          </strong>
          <svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true">
            <For each={barsOf(props.ticket.code)}>
              {(bar) => <rect x={bar.x} width={bar.width} height="40" />}
            </For>
          </svg>
          <code>{props.ticket.code}</code>
        </div>
        <Show when={torn()}>
          <span class="velvet-fibres" aria-hidden="true">
            <For each={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]}>
              {(i) => (
                <i
                  style={{
                    '--at': \`\${i * 8.4 + 2}%\`,
                    '--dx': String(((i * 37) % 80) - 34),
                    '--dy': String(60 + ((i * 53) % 90)),
                    '--turn': \`\${i * 97}deg\`,
                  }}
                />
              )}
            </For>
          </span>
        </Show>
      </div>
      <p role="status">
        {torn()
          ? 'Torn at the door. Enjoy the film.'
          : \`Booked \${props.ticket.seats.join(', ')} for \${props.ticket.time}. Pull the stub to tear it.\`}
      </p>
      <div class="velvet-booking-actions">
        <Show when={!torn()}>
          <button type="button" onClick={tear} ref={(element) => (tearButton = element)}>
            Tear the stub
          </button>
        </Show>
        <button
          type="button"
          class="velvet-again"
          onClick={() => props.onAgain()}
          ref={(element) => (againButton = element)}
        >
          Book more seats
        </button>
      </div>
    </div>
  );
}
`;export{e as default};