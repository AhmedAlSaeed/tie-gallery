var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, flush, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, focusReceipt, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import styles from './Terrain.css?inline';
import { TerrainArt } from './Terrain/art';
import { difficultyChoices, routeChoices, seasonChoices } from './Terrain/data';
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
    schema: v.picklist(routeChoices.values, 'Choose a route.'),
    type: 'select',
    props: {
      label: 'Route',
      options: routeChoices.options,
    },
  }),
  season: terrainField({
    schema: v.picklist(seasonChoices.values, 'Choose a season.'),
    type: 'select',
    props: {
      label: 'Season',
      options: seasonChoices.options,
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
    schema: v.picklist(difficultyChoices.values, 'Choose a difficulty.'),
    type: 'radio',
    props: {
      label: 'Difficulty',
      options: difficultyChoices.options,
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
  .states(({ value: { distance, elevation, party, season, difficulty }, computed }) => ({
    stats: {
      value: computed(() =>
        trailStats(distance(), elevation(), party(), difficultyChoices.get(difficulty()), season()),
      ),
    },
  }))
  .actions({
    issue: (value) =>
      issuePermit(value, {
        route: routeChoices.get(value.route),
        difficulty: difficultyChoices.get(value.difficulty),
        season: seasonChoices.get(value.season),
      }),
  })
  .build();

export default function Terrain(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);

  const route = createMemo(() => routeChoices.get(live.value.route()));
  const distance = (): number => live.value.distance();
  const elevation = (): number => live.value.elevation();
  const marker = createMemo(() => pointAlong(route().points, distance() / 30));

  const restart = (): void => {
    form.reset();
    flush();
    live.focus('hiker');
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
          when={live.actions.issue.result()}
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
                  <button type="button" class="terrain-clear" onClick={() => form.reset()}>
                    Clear
                  </button>
                </div>
              </TerrainForm>
            </>
          }
        >
          {(issued) => (
            <TerrainPermit permit={issued()} ref={focusReceipt(form)} onReset={restart} />
          )}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};