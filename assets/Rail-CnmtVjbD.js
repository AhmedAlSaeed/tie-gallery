var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import {
  CARRIAGES,
  DEPARTURES,
  PASSENGERS,
  ROUTES,
  routeOptions,
  carriageOptions,
  type Stop,
} from './Rail/data';
import { buildTicket, departureOf, fareOf, partySizeOf, pointAlong } from './Rail/logic';
import { RailArt, RailReceipt, RailStations } from './Rail/parts';
import { RailForm, railField, tie } from './Rail/registry';
import { dataOf } from '../plugins/data-of';
import { artOf } from '../plugins/step-art';
import styles from './Rail.css?inline';

export const railSchema = v.object({
  route: railField({
    schema: v.picklist(
      routeOptions.map((item) => item.value),
      'Required',
    ),
    type: 'radio',
    props: {
      label: 'Rail line',
      description: 'Four lines leave Kyōto from platform 14.',
      options: [...routeOptions],
    },
  }),
  departure: railField({
    schema: v.picklist(
      DEPARTURES.map((item) => item.value),
      'Required',
    ),
    type: 'select',
    props: { label: 'Departure', options: [...DEPARTURES] },
  }),
  date: railField({
    schema: v.pipe(v.string('Required'), v.isoDate('Choose a valid travel date')),
    type: 'date',
    props: {
      label: 'Travel date',
      placeholder: '2027-10-14',
      description: 'Choose a travel date.',
    },
  }),
  carriage: railField({
    schema: v.picklist(
      carriageOptions.map((item) => item.value),
      'Required',
    ),
    type: 'radio',
    props: {
      label: 'Carriage',
      description: 'Every seat is reserved.',
      options: [...carriageOptions],
    },
  }),
  passengers: railField({
    schema: v.picklist(
      PASSENGERS.map((item) => item.value),
      'Required',
    ),
    type: 'select',
    props: { label: 'Passengers', options: [...PASSENGERS] },
  }),
  name: railField({
    schema: v.pipe(v.string('Required'), v.trim(), v.minLength(2, 'Enter the passenger name')),
    type: 'text',
    props: {
      label: 'Passenger name',
      placeholder: 'Aiko Tanaka',
      description: 'Printed on the ticket.',
    },
  }),
  email: railField({
    schema: v.pipe(v.string('Required'), v.trim(), v.email('Enter a valid email address')),
    type: 'text',
    props: {
      label: 'Email',
      placeholder: 'aiko@example.jp',
      inputType: 'email',
      description: 'Receipt and platform notice.',
    },
  }),
});

export const definition = tie
  .schema(railSchema)
  .fields(({ value: { passengers }, option, computed }) => [
    {
      type: 'stop',
      role: 'step',
      props: {
        title: 'Route',
        key: 'route',
        description: 'Choose the line, departure and date.',
        station: 'Kyōto',
        jp: '京都',
        at: 0.1,
      },
      fields: [{ key: 'route' }, { key: 'departure' }, { key: 'date' }],
    },
    {
      type: 'stop',
      role: 'step',
      props: {
        title: 'Carriage',
        key: 'carriage',
        description: 'Pick a carriage and count the party.',
        station: 'Nagoya',
        jp: '名古屋',
        at: 0.55,
      },
      fields: [
        { key: 'carriage' },
        { key: 'passengers' },
        {
          key: 'fare',
          type: 'text',
          hidden: true,
          value: computed(() =>
            fareOf(
              dataOf(option('route'), ROUTES[0]!),
              dataOf(option('carriage'), CARRIAGES[0]!),
              partySizeOf(passengers()),
            ),
          ),
        },
      ],
    },
    {
      type: 'stop',
      role: 'step',
      props: {
        title: 'Passenger',
        key: 'passenger',
        description: 'Issue the ticket in the passenger name.',
        station: 'Tōkyō',
        jp: '東京',
        at: 0.94,
      },
      fields: [{ key: 'name' }, { key: 'email' }],
    },
  ])
  .defaults({
    route: 'tokaido',
    departure: '07:10',
    date: '2027-10-14',
    carriage: 'ordinary',
    passengers: '1',
    name: '',
    email: '',
  })
  .actions({
    issue: (value, { option }) =>
      buildTicket(
        value,
        dataOf(option('route'), ROUTES[0]!),
        dataOf(option('carriage'), CARRIAGES[0]!),
      ),
  })
  .build();

function RailNav(): JSX.Element {
  const { steps } = injectForm(definition);
  const nextTitle = (): string => steps.steps[steps.index + 1]?.title ?? 'next station';
  return (
    <>
      <div class="rail-actions">
        <Show
          when={!steps.isFirst}
          fallback={<span class="rail-actions-blank" aria-hidden="true" />}
        >
          <button type="button" class="rail-back" onClick={() => steps.back()}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M12 4 L6 10 L12 16" />
            </svg>
            Back
          </button>
        </Show>
        <span class="rail-actions-count">
          <span>0{steps.index + 1}</span> / 0{steps.steps.length}
        </span>
        <Show
          when={steps.isLast}
          fallback={
            <button type="button" class="rail-next" onClick={() => void steps.next()}>
              {nextTitle()}
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M8 4 L14 10 L8 16" />
              </svg>
            </button>
          }
        >
          <button type="submit" class="rail-issue" disabled={steps.steps.length === 0}>
            Issue ticket · 発券
          </button>
        </Show>
      </div>
      <p class="rail-fineprint">Demo booking. No fare is charged and no ticket is posted.</p>
    </>
  );
}

export default function Rail(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const stepIndex = (): number => live.steps.index;
  const ticket = (): InferActionResult<typeof definition, 'issue'> | undefined =>
    live.actions.issue.result();

  const currentRoute = createMemo(() => dataOf(live.option('route'), ROUTES[0]!));
  const currentCarriage = createMemo(() => dataOf(live.option('carriage'), CARRIAGES[0]!));
  const currentDeparture = (): string => departureOf(live.value.departure()).label;
  const currentDate = (): string => live.value.date()?.trim() || 'Set date';
  const partySize = (): number => partySizeOf(live.value.passengers());
  const stop = (): Stop | undefined => artOf<Stop>(live.steps.current);
  const train = createMemo(() => pointAlong(currentRoute().points, stop()?.at ?? 0));

  return (
    <section data-showcase="rail" class="rail-stage" aria-labelledby="rail-title">
      <style>{styles}</style>
      <RailArt
        route={currentRoute()}
        carriage={currentCarriage()}
        date={currentDate()}
        departure={currentDeparture()}
        fare={live.value.fare() ?? '—'}
        partySize={partySize()}
        train={train()}
      />

      <div class="rail-panel">
        <div class="rail-panel-head">
          <div>
            <span class="rail-panel-kicker">
              Step {stepIndex() + 1} · {stop()?.jp}
            </span>
            <h3 aria-live="polite" aria-atomic="true" class="rail-panel-title">
              {live.steps.current?.title}
            </h3>
          </div>
          <span class="rail-panel-ref">先着順</span>
        </div>

        <RailStations stepIndex={stepIndex()} steps={live.steps.steps} />

        <Show
          when={ticket()}
          keyed
          fallback={
            <RailForm form={form} idPrefix="rail" action="issue" class="rail-form">
              <RailNav />
            </RailForm>
          }
        >
          {(held) => <RailReceipt held={held} onReset={() => form.reset()} />}
        </Show>

        <div class="rail-panel-foot" aria-hidden="true">
          <span>Kyoto Station · 京都駅</span>
          <span>TICKET OFFICE 07</span>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};