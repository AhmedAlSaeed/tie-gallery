var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, flush, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { injectForm, createTieForm, focusReceipt } from '@tiekit/form-solid';
import * as v from 'valibot';
import { cabinChoices, destinationChoices } from './Orbit/data';
import styles from './Orbit.css?inline';
import { OrbitArt } from './Orbit/art';
import { firstLaunchDay, issueTicket, money, totalFare } from './Orbit/logic';
import { OrbitHead, OrbitTicket } from './Orbit/parts';
import { OrbitForm, tie } from './Orbit/registry';

const definition = tie
  .fields([
    {
      key: 'destination',
      type: 'destination',
      schema: v.picklist(destinationChoices.values, 'Choose a destination.'),
      props: {
        label: 'Destination',
        className: 'orbit-dest-fieldset',
        options: destinationChoices.options,
      },
    },
    {
      type: 'row',
      fields: [
        {
          key: 'traveler',
          type: 'text',
          schema: v.pipe(
            v.string('Name the lead traveler.'),
            v.check((value) => value.trim().length >= 2, 'Name the lead traveler.'),
          ),
          props: {
            label: 'Lead traveler',
            description: 'This name goes on the boarding pass.',
            placeholder: 'Ada Lovelace',
            autocomplete: 'name',
          },
        },
        {
          key: 'email',
          type: 'text',
          schema: v.pipe(
            v.string('Enter a contact email.'),
            v.trim(),
            v.email('Enter a contact email.'),
          ),
          props: {
            label: 'Contact email',
            placeholder: 'ada@kestrel.space',
            autocomplete: 'email',
            format: 'email',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          key: 'date',
          type: 'date',
          schema: v.pipe(v.string('Pick a launch window.'), v.isoDate('Pick a launch window.')),
          props: { label: 'Launch window' },
        },
        {
          key: 'passengers',
          type: 'seats',
          schema: v.pipe(
            v.number('Choose 1 to 4 seats.'),
            v.integer('Choose 1 to 4 seats.'),
            v.minValue(1, 'Choose 1 to 4 seats.'),
            v.maxValue(4, 'Choose 1 to 4 seats.'),
          ),
          wrap: { frame: { readout: true } },
          props: { label: 'Crew seats' },
        },
      ],
    },
    {
      key: 'cabin',
      type: 'cabin',
      schema: v.picklist(cabinChoices.values, 'Choose a cabin.'),
      props: {
        label: 'Cabin class',
        options: cabinChoices.options,
      },
    },
  ])
  .defaults({ destination: 'europa', cabin: 'cruiser', passengers: 1 })
  .states(({ value: { destination, cabin, passengers }, computed }) => ({
    date: {
      check: (value) => (value < firstLaunchDay() ? 'Launch must be in the future.' : undefined),
    },
    total: {
      value: computed(() =>
        totalFare(destinationChoices.get(destination()), cabinChoices.get(cabin()), passengers()),
      ),
    },
  }))
  .actions({
    book: (value) =>
      issueTicket(value, destinationChoices.get(value.destination), cabinChoices.get(value.cabin)),
  })
  .build();

export default function Orbit(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const selected = createMemo(() => destinationChoices.get(live.value.destination()));
  const total = () => live.value.total() ?? 0;

  const restart = (): void => {
    form.reset();
    flush();
    live.focus('traveler');
  };

  return (
    <section data-showcase="orbit" class="orbit-stage" aria-labelledby="orbit-title">
      <style>{styles}</style>
      <OrbitArt
        selected={selected()}
        date={live.value.date() ?? ''}
        total={total()}
        onSelect={(id) => form.set('destination', id)}
      />
      <div class="orbit-panel">
        <Show
          when={live.actions.book.result()}
          fallback={
            <>
              <OrbitHead />
              <OrbitForm
                form={form}
                idPrefix="orbit"
                action="book"
                layoutStyle="none"
                class="orbit-form"
              >
                <div class="orbit-total">
                  <span>
                    Estimated fare · {live.value.passengers()}{' '}
                    {live.value.passengers() === 1 ? 'seat' : 'seats'}
                  </span>
                  <strong>{money(total())}</strong>
                </div>
                <div class="orbit-actions">
                  <button type="submit" class="orbit-submit" disabled={live.actions.book.pending}>
                    Confirm booking
                  </button>
                  <button type="button" class="orbit-clear" onClick={() => form.reset()}>
                    Clear
                  </button>
                </div>
              </OrbitForm>
            </>
          }
        >
          {(issued) => <OrbitTicket ticket={issued()} ref={focusReceipt(form)} onReset={restart} />}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};