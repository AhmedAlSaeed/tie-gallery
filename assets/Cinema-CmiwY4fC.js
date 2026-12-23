var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, flush, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as z from 'zod';
import { CinemaDefs, CinemaHouse, CinemaPoster, posterText } from './Cinema/art';
import { ADULT, JUNIOR, PRICES, SHOWTIMES } from './Cinema/data';
import { billOf, printTicket, seatOptions, showtimeOf } from './Cinema/logic';
import { CinemaMachine, CinemaTicket } from './Cinema/parts';
import { CinemaForm, tie } from './Cinema/registry';
import styles from './Cinema.css?inline';

const portions = z
  .number('Enter a number from 0 to 9.')
  .int('Use whole numbers only.')
  .min(0, 'Enter a number from 0 to 9.')
  .max(9, 'Nine is the most we can carry.');

const definition = tie
  .schema(
    z.object({
      time: z.string(),
      seats: z.array(z.string()).min(1, 'Pick at least one seat.'),
      corn: portions,
      tea: portions,
      nuts: portions,
      kids: portions,
    }),
  )
  .fields([
    {
      key: 'time',
      type: 'marquee',
      className: 'velvet-showtimes',
      props: {
        label: 'Tonight',
        options: SHOWTIMES.map(({ value, label }) => ({ value, label })),
      },
    },
    {
      key: 'seats',
      type: 'seats',
      className: 'velvet-house',
      props: { label: 'Seats', description: 'A new showtime clears your seats.' },
    },
    {
      type: 'counter',
      fields: [
        {
          key: 'corn',
          type: 'stepper',
          props: { label: \`Maple popcorn · $\${PRICES.corn}\`, art: 'corn' },
        },
        { key: 'tea', type: 'stepper', props: { label: \`Iced tea · $\${PRICES.tea}\`, art: 'tea' } },
        {
          key: 'nuts',
          type: 'stepper',
          props: { label: \`Roast nuts · $\${PRICES.nuts}\`, art: 'nuts' },
        },
        {
          key: 'kids',
          type: 'stepper',
          props: { label: \`Junior seat · $\${JUNIOR}\`, art: 'booster' },
        },
      ],
    },
  ])
  .defaults({ time: '21:00', seats: ['D5', 'D6', 'D7'], corn: 2, tea: 1, nuts: 0, kids: 1 })
  .onEdit('time', (_edit, { set }) => {
    set('seats', []);
    set('kids', 0);
  })
  .states(({ value: { time, seats, corn, tea, nuts, kids }, computed }) => ({
    seats: {
      props: {
        options: computed(() => seatOptions(time())),
        juniors: computed(() => kids()),
      },
    },
    kids: {
      check: (count) => (count > seats().length ? 'Pick a seat for each junior.' : undefined),
    },
    bill: {
      value: computed(() =>
        billOf(seats().length, kids(), { corn: corn(), tea: tea(), nuts: nuts() }),
      ),
    },
  }))
  .actions({ reserve: (value) => printTicket(value, value.bill.total) })
  .build();

export default function Cinema(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  let stage: HTMLDivElement | undefined;
  let cool: HTMLDivElement | undefined;
  let warm: HTMLDivElement | undefined;
  createEffect(
    () => live.value.time(),
    (time, previous) => {
      if (previous === undefined || previous === time || stage === undefined) return;
      const element = stage;
      element.classList.remove('velvet-reopen');
      void element.offsetWidth;
      element.classList.add('velvet-reopen');
    },
  );
  const again = (): void => {
    form.reset();
    flush();
    stage?.querySelector<HTMLInputElement>('.velvet-seat input[tabindex="0"]')?.focus();
  };
  return (
    <section class="velvet" data-showcase="cinema" aria-label={posterText}>
      <style>{styles}</style>
      <CinemaDefs />
      <div
        class="velvet-stage"
        data-mood={showtimeOf(live.value.time()).mood}
        data-booked={live.actions.reserve.result() === undefined ? 'false' : 'true'}
        ref={(element) => (stage = element)}
      >
        <CinemaHouse
          onLight={(light) => {
            if (cool !== undefined) {
              cool.style.opacity = light.cool.toFixed(3);
              cool.style.transform = \`translateX(\${(light.drift * 30).toFixed(2)}%)\`;
            }
            if (warm !== undefined) warm.style.opacity = light.warm.toFixed(3);
          }}
        />
        <div class="velvet-notice">
          <CinemaPoster />
          <p>
            Adult \${ADULT}
            <br />
            Junior \${JUNIOR}
          </p>
        </div>
        <CinemaForm
          form={form}
          idPrefix="cinema"
          action="reserve"
          layoutStyle="none"
          class="velvet-form"
          inert={live.actions.reserve.result() !== undefined}
        >
          <Show when={live.value.bill()}>
            {(bill) => (
              <CinemaMachine
                bill={bill()}
                time={live.value.time()}
                pending={live.actions.reserve.pending}
              />
            )}
          </Show>
        </CinemaForm>
        <div
          class="velvet-spill velvet-spill-cool"
          aria-hidden="true"
          ref={(element) => (cool = element)}
        />
        <div
          class="velvet-spill velvet-spill-warm"
          aria-hidden="true"
          ref={(element) => (warm = element)}
        />
        <Show when={live.actions.reserve.result()}>
          {(ticket) => <CinemaTicket ticket={ticket()} onAgain={again} />}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};