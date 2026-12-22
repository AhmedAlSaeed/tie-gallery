var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import styles from './Terrain.css?inline';
import { TerrainArt } from './Terrain/art';
import { dataOf } from '../plugins/data-of';
import {
  difficulties,
  difficultyOptions,
  routeOptions,
  routes,
  seasonOptions,
  seasons,
} from './Terrain/data';
import { issuePermit, pointAlong, trailStats } from './Terrain/logic';
import { TerrainHead, TerrainPermit } from './Terrain/parts';
import { terrainField, TerrainForm, tie } from './Terrain/registry';

const between = (min: number, max: number, message: string) =>
  v.pipe(v.number(message), v.integer(message), v.minValue(min, message), v.maxValue(max, message));

export const trail = v.object({
  hiker: terrainField({
    schema: v.pipe(
      v.string('Name the trail lead or group.'),
      v.check((value) => value.trim().length >= 2, 'Name the trail lead or group.'),
    ),
    type: 'text',
    props: {
      label: 'Trail lead or group',
      description: 'This name appears on the permit.',
      placeholder: 'Cedar Wanderers',
    },
  }),
  party: terrainField({
    schema: between(1, 8, 'Party size must be 1–8 hikers.'),
    type: 'number',
    className: 'terrain-party',
    props: { label: 'Party' },
  }),
  route: terrainField({
    schema: v.picklist(
      routeOptions.map((item) => item.value),
      'Choose a route.',
    ),
    type: 'select',
    props: {
      label: 'Route',
      options: [...routeOptions],
    },
  }),
  season: terrainField({
    schema: v.picklist(
      seasonOptions.map((item) => item.value),
      'Choose a season.',
    ),
    type: 'select',
    props: {
      label: 'Season',
      options: [...seasonOptions],
    },
  }),
  distance: terrainField({
    schema: between(1, 30, 'Distance must be 1–30 km.'),
    type: 'slider',
    wrap: { frame: { unit: 'km' } },
    props: { label: 'One-way distance' },
  }),
  elevation: terrainField({
    schema: between(100, 2200, 'Gain must be 100–2200 m.'),
    type: 'slider',
    wrap: { frame: { unit: 'm' } },
    props: { label: 'Elevation gain', step: 50 },
  }),
  difficulty: terrainField({
    schema: v.picklist(
      difficultyOptions.map((item) => item.value),
      'Choose a difficulty.',
    ),
    type: 'radio',
    props: {
      label: 'Difficulty',
      options: [...difficultyOptions],
    },
  }),
});

const definition = tie
  .schema(trail)
  .fields([
    { type: 'grid', props: { columns: 2 }, fields: [{ key: 'hiker' }, { key: 'party' }] },
    { type: 'grid', props: { columns: 2 }, fields: [{ key: 'route' }, { key: 'season' }] },
  ])
  .defaults({
    hiker: '',
    route: 'cedar',
    distance: 12,
    elevation: 650,
    party: 2,
    season: 'autumn',
    difficulty: 'moderate',
  })
  .states(({ value: { distance, elevation, party, season }, option, computed }) => ({
    stats: {
      value: computed(() =>
        trailStats(
          distance(),
          elevation(),
          party(),
          dataOf(option('difficulty'), difficulties[1]!),
          season(),
        ),
      ),
    },
  }))
  .actions({
    issue: (value, { option }) =>
      issuePermit(value, {
        route: dataOf(option('route'), routes[0]!),
        difficulty: dataOf(option('difficulty'), difficulties[1]!),
        season: dataOf(option('season'), seasons[0]!),
      }),
  })
  .build();

export default function Terrain(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const permit = (): InferActionResult<typeof definition, 'issue'> | undefined =>
    live.actions.issue.result();

  const route = createMemo(() => dataOf(live.option('route'), routes[0]!));
  const distance = (): number => live.value.distance();
  const elevation = (): number => live.value.elevation();
  const marker = createMemo(() => pointAlong(route().points, distance() / 30));
  const reset = (): void => {
    form.reset();
  };

  return (
    <section data-showcase="terrain" class="terrain-stage" aria-labelledby="terrain-title">
      <style>{styles}</style>
      <Show when={live.value.stats()}>
        {(stats) => (
          <TerrainArt
            route={route()}
            marker={marker()}
            distance={distance()}
            elevation={elevation()}
            stats={stats()}
          />
        )}
      </Show>
      <div class="terrain-panel">
        <Show
          when={permit()}
          fallback={
            <>
              <TerrainHead />
              <TerrainForm
                form={form}
                idPrefix="terrain"
                action="issue"
                layoutStyle="none"
                class="terrain-form"
              >
                <div class="terrain-actions">
                  <button
                    type="submit"
                    class="terrain-submit"
                    disabled={live.actions.issue.pending}
                  >
                    Issue trail permit
                  </button>
                  <button type="button" class="terrain-clear" onClick={reset}>
                    Clear
                  </button>
                </div>
              </TerrainForm>
            </>
          }
        >
          {(issued) => <TerrainPermit permit={issued()} onReset={reset} />}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};