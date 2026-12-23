var e=`/** @jsxImportSource @solidjs/web */
import { flush, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, focusReceipt, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import styles from './Reservation.css?inline';
import { dates, seats, times } from './Reservation/data';
import { ReservationForm, tie } from './Reservation/registry';
import { bookingCode } from './Reservation/logic';
import { ReservationArt } from './Reservation/art';
import { BookingConfirm, ReservationIntro } from './Reservation/parts';

export const reservation = v.object({
  date: v.picklist(dates.values, 'Choose an evening.'),
  time: v.picklist(times.values, 'Choose a time.'),
  party: v.pipe(
    v.number('Choose 1–8 guests.'),
    v.integer('Choose 1–8 guests.'),
    v.minValue(1, 'Choose 1–8 guests.'),
    v.maxValue(8, 'Choose 1–8 guests.'),
  ),
  seating: v.picklist(seats.values, 'Choose a seating area.'),
  name: v.pipe(
    v.string('Please tell us who is dining.'),
    v.check((value) => value.trim().length >= 2, 'Please tell us who is dining.'),
  ),
  email: v.pipe(
    v.string('Enter a valid email address.'),
    v.trim(),
    v.email('Enter a valid email address.'),
  ),
  notes: v.string(),
});

export const COUNTER_SEATS = 6;

export const reservationDefinition = tie
  .schema(reservation)
  .fields([
    { key: 'date' },
    { key: 'time' },
    {
      type: 'grid',
      props: { columns: 2 },
      fields: [{ key: 'party' }, { key: 'seating' }],
    },
    {
      type: 'grid',
      props: { columns: 2 },
      fields: [{ key: 'name' }, { key: 'email' }],
    },
    { key: 'notes' },
  ])
  .field('date', {
    type: 'radio',
    props: {
      layout: 'date',
      label: 'Evening',
      options: dates.options,
    },
  })
  .field('time', {
    type: 'radio',
    props: {
      layout: 'time',
      label: 'Time',
      options: times.options,
    },
  })
  .field('party', {
    type: 'number',
    props: {
      label: 'Guests',
      description: 'Changing the party size may change the seating options.',
    },
  })
  .field('seating', {
    type: 'radio',
    props: {
      layout: 'seating',
      label: 'Seating',
      options: seats.options,
    },
  })
  .field('name', {
    type: 'text',
    props: { autocomplete: 'name', label: 'Name', placeholder: 'Claire Morel' },
  })
  .field('email', {
    type: 'text',
    props: {
      autocomplete: 'email',
      label: 'Email',
      inputType: 'email',
      placeholder: 'claire@example.ch',
    },
  })
  .field('notes', {
    type: 'textarea',
    wrap: { frame: { optionalLabel: true } },
    props: {
      label: 'Dietary notes or occasion',
      placeholder: 'One vegetarian, celebrating a birthday…',
      rows: 2,
    },
  })
  .defaults({
    date: 'fri',
    time: 'prime',
    party: 2,
    seating: 'dining',
    name: '',
    email: '',
    notes: '',
  })
  .states(({ value: { time, party, seating } }) => ({
    date: { resets: [time] },
    seating: {
      check: (seat) =>
        seat === 'counter' && party() > COUNTER_SEATS
          ? 'The counter seats up to six guests.'
          : undefined,
      resets: { when: seating.is('counter'), paths: [party] },
    },
  }))
  .onEdit('party', (edit, { value, set }) => {
    if (edit.to > COUNTER_SEATS && value.seating() === 'counter') set('seating', 'dining');
  })
  .actions({
    reserve: (value) => {
      const date = dates.get(value.date);
      const time = times.get(value.time);
      const seating = seats.get(value.seating);
      return {
        name: value.name.trim(),
        email: value.email.trim(),
        date,
        time,
        party: value.party,
        seating,
        notes: value.notes.trim(),
        code: bookingCode(date, time, value.party),
      };
    },
  })
  .build();

export default function Reservation(): JSX.Element {
  const form = createTieForm(reservationDefinition);
  const live = injectForm(form);

  const restart = (): void => {
    form.reset();
    flush();
    live.focus('date');
  };

  return (
    <section data-showcase="reservation" class="rsv-stage" aria-labelledby="rsv-title">
      <style>{styles}</style>
      <ReservationArt />
      <div class="rsv-panel">
        <Show
          when={live.actions.reserve.result()}
          keyed
          fallback={
            <>
              <ReservationIntro />
              <ReservationForm form={form} idPrefix="rsv" action="reserve" class="rsv-form">
                <button class="rsv-submit" type="submit" disabled={live.actions.reserve.pending}>
                  <span>Request reservation</span>
                  <span aria-hidden="true">↗</span>
                </button>
                <p class="rsv-note">
                  Demo reservation. No table is actually booked and no email is sent.
                </p>
              </ReservationForm>
            </>
          }
        >
          {(held) => <BookingConfirm held={held} ref={focusReceipt(form)} onReset={restart} />}
        </Show>
        <div class="rsv-panel-foot" aria-hidden="true">
          <span>Maison Verre</span>
          <span>Rue des Bains 18 · Genève</span>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};