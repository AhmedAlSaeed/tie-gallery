var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import styles from './Terrain.css?inline';
import { TerrainArt } from './Terrain/art';
import { difficulties, routes, seasons } from './Terrain/data';
import { issuePermit, pointAlong, routeById, trailStats } from './Terrain/logic';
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
    props: { label: 'Trail lead or group', placeholder: 'Cedar Wanderers' },
  }),
  party: terrainField({
    schema: between(1, 8, 'Party size must be 1–8 hikers.'),
    type: 'number',
    className: 'terrain-party',
    props: { label: 'Party' },
  }),
  route: terrainField({
    schema: v.picklist(
      routes.map((item) => item.id),
      'Choose a route.',
    ),
    type: 'select',
    props: {
      label: 'Route',
      options: routes.map((item) => ({ value: item.id, label: item.name })),
    },
  }),
  season: terrainField({
    schema: v.picklist(
      seasons.map((item) => item.id),
      'Choose a season.',
    ),
    type: 'select',
    props: {
      label: 'Season',
      options: seasons.map((item) => ({ value: item.id, label: \`\${item.name} · \${item.note}\` })),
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
      difficulties.map((item) => item.id),
      'Choose a difficulty.',
    ),
    type: 'radio',
    props: {
      label: 'Difficulty',
      options: difficulties.map((item) => ({ value: item.id, label: item.name })),
    },
  }),
});

const definition = tie
  .schema(trail)
  .fields([
    { type: 'grid', props: { columns: 2 }, fields: [{ key: 'hiker' }, { key: 'party' }] },
    { type: 'grid', props: { columns: 2 }, fields: [{ key: 'route' }, { key: 'season' }] },
  ])
  .states(({ value: { distance, elevation, party, difficulty, season }, computed }) => ({
    stats: {
      value: computed(() =>
        trailStats(
          distance() ?? 12,
          elevation() ?? 650,
          party() ?? 2,
          difficulty() ?? 'moderate',
          season() ?? 'autumn',
        ),
      ),
    },
  }))
  .defaults({
    hiker: '',
    route: 'cedar',
    distance: 12,
    elevation: 650,
    party: 2,
    season: 'autumn',
    difficulty: 'moderate',
  })
  .actions({ issue: (value) => issuePermit(value) })
  .build();

export default function Terrain(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const permit = (): InferActionResult<typeof definition, 'issue'> | undefined =>
    live.actions.issue.result();

  const route = createMemo(() => routeById(live.value.route()));
  const distance = (): number => live.value.distance();
  const elevation = (): number => live.value.elevation();
  const marker = createMemo(() => pointAlong(route().points, distance() / 30));
  const reset = (): void => {
    form.reset();
  };

  return (
    <section class="terrain-stage" aria-labelledby="terrain-title">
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