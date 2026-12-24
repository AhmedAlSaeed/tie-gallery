var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import styles from './LowWater.css?inline';
import { LowWaterForm, tie } from './LowWater/registry';
import { LookContext, Sea } from './LowWater/scene';
import {
  isoToday,
  LONG_STAY,
  longDay,
  lowWater,
  nextDry,
  nightOf,
  nightsOf,
  plusDays,
  shortDay,
  troubleWith,
} from './LowWater/sky';

const today = isoToday();

const stay = z
  .object({ start: z.iso.date().optional(), end: z.iso.date().optional() })
  .superRefine((value, ctx) => {
    const message = troubleWith(value);
    if (message !== undefined) ctx.addIssue({ code: 'custom', message });
  });

const cottage = tie
  .fields([
    {
      key: 'stay',
      type: 'moons',
      required: true,
      schema: stay,
      props: {
        label: 'Your nights',
        minDate: today,
        maxDate: plusDays(today, 400),
        frameClassName: 'lw-stay',
      },
    },
    {
      type: 'board',
      fields: [
        {
          key: 'name',
          type: 'text',
          required: true,
          props: { label: 'Name for the log', frameClassName: 'lw-name' },
        },
        {
          key: 'guests',
          type: 'windows',
          required: true,
          schema: z.number().int().min(1).max(6),
          props: { label: 'Guests', frameClassName: 'lw-guests' },
        },
        {
          key: 'boat',
          type: 'flag',
          props: {
            label: 'Supply boat',
            note: 'Fly the flag for a supply boat',
            frameClassName: 'lw-boat',
          },
        },
      ],
    },
  ])
  .states(({ value, computed }) => ({
    nights: { value: computed(() => nightsOf(value.stay())) },
    loaves: {
      value: computed(() => Math.ceil((nightsOf(value.stay()) * (value.guests() ?? 1)) / 2)),
    },
    boat: { inactive: computed(() => nightsOf(value.stay()) < LONG_STAY) },
  }))
  .defaults({ guests: 2, boat: false })
  .actions({ cross: (value) => value })
  .build();

export default function LowWater(): JSX.Element {
  const form = createTieForm(cottage);
  const live = injectForm(form);
  const [day, setDay] = createSignal(nextDry(today));
  const crossed = () => live.actions.cross.result();
  const night = () => nightOf(crossed()?.stay.start ?? day());
  const packed = (): string => {
    const nights = live.value.nights() ?? 0;
    const loaves = live.value.loaves() ?? 0;
    return nights === 0
      ? \`Next dry crossing: \${shortDay(nextDry(today))}\`
      : \`Bring \${loaves} \${loaves === 1 ? 'loaf' : 'loaves'} for \${nights} \${nights === 1 ? 'night' : 'nights'}\`;
  };

  return (
    <section class="lw-stage" aria-label="A tidal island and its cottage">
      <style>{styles}</style>
      <Sea
        night={night()}
        guests={crossed()?.guests ?? live.value.guests() ?? 0}
        crossed={crossed() !== undefined}
      />
      <LookContext value={{ day, setDay }}>
        <Show
          when={crossed()}
          fallback={
            <LowWaterForm
              form={form}
              idPrefix="low-water"
              action="cross"
              layoutStyle="none"
              class="lw-form"
            >
              <div class="lw-tide">
                <p class="lw-day">{longDay(day())}</p>
                <p class="lw-road-word" data-dry={night().dry ? '' : undefined}>
                  {night().dry ? \`Walk across at \${lowWater(day())}\` : 'The road is under water'}
                </p>
                <p class="lw-phase">{night().name}</p>
              </div>
              <div class="lw-leave">
                <p class="lw-packed" role="status">
                  {packed()}
                </p>
                <button type="submit" class="lw-go" disabled={live.actions.cross.pending}>
                  Take the cottage
                </button>
              </div>
            </LowWaterForm>
          }
        >
          {(done) => (
            <div class="lw-card" ref={focusReceipt(form)}>
              <p class="lw-day">{longDay(done().stay.start ?? today)}</p>
              <p class="lw-card-line">
                {done().name}, the road opens at {lowWater(done().stay.start ?? today)}.
              </p>
              <p class="lw-card-small">
                {done().nights} {done().nights === 1 ? 'night' : 'nights'}, {done().guests}{' '}
                {done().guests === 1 ? 'guest' : 'guests'}, {done().loaves}{' '}
                {done().loaves === 1 ? 'loaf' : 'loaves'}
                {done().boat === true ? ', and the supply boat' : ''}. Walk back on{' '}
                {longDay(done().stay.end ?? today)} at {lowWater(done().stay.end ?? today)}.
              </p>
              <button type="button" class="lw-go" onClick={() => restartForm(form)}>
                Plan another stay
              </button>
            </div>
          )}
        </Show>
      </LookContext>
    </section>
  );
}
`;export{e as default};