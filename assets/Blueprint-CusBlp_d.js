var e=`/** @jsxImportSource @solidjs/web */
import { type InferInput } from '@tiekit/form';
import { type DeepPartial } from '@tiekit/core';
import { assume } from '@tiekit/core';
import { createSignal, For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as v from 'valibot';
import { type InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm, Provide } from '@tiekit/form-solid';
import styles from './Blueprint.css?inline';
import { PLAN_SLICES, USES, WALLS } from './Blueprint/data';
import { sheetCode, statsOf, clampNumber } from './Blueprint/logic';
import { IssuedPanel, SheetPreview, BLUEPRINT } from './Blueprint/parts';
import { BlueprintForm, blueprintField, tie } from './Blueprint/registry';

const roomPlan = v.object({
  room: blueprintField({
    schema: v.pipe(
      v.string('Name the room before issuing a sheet.'),
      v.check((value) => value.trim().length > 0, 'Name the room before issuing a sheet.'),
      v.check((value) => value.trim().length >= 2, 'Room name needs at least two characters.'),
    ),
    type: 'text',
    wrap: { frame: { index: 'A' } },
    props: {
      label: 'Room name',
      placeholder: 'North Studio',
      description: 'Name written on the drawing title block.',
    },
  }),
  width: blueprintField({
    schema: v.pipe(
      v.number('Enter the room width in metres.'),
      v.minValue(2, 'Width must sit between 2.0 and 18.0 m.'),
      v.maxValue(18, 'Width must sit between 2.0 and 18.0 m.'),
    ),
    type: 'number',
    wrap: { frame: { index: 'B' } },
    props: {
      label: 'Width',
      placeholder: '6.4',
      step: 0.1,
      description: 'East-to-west span in metres.',
    },
  }),
  depth: blueprintField({
    schema: v.pipe(
      v.number('Enter the room depth in metres.'),
      v.minValue(2, 'Depth must sit between 2.0 and 16.0 m.'),
      v.maxValue(16, 'Depth must sit between 2.0 and 16.0 m.'),
    ),
    type: 'number',
    wrap: { frame: { index: 'C' } },
    props: {
      label: 'Depth',
      placeholder: '4.2',
      step: 0.1,
      description: 'North-to-south span in metres.',
    },
  }),
  height: blueprintField({
    schema: v.pipe(
      v.number('Enter the ceiling height in metres.'),
      v.minValue(2, 'Ceiling height must sit between 2.0 and 6.0 m.'),
      v.maxValue(6, 'Ceiling height must sit between 2.0 and 6.0 m.'),
    ),
    type: 'number',
    wrap: { frame: { index: 'D' } },
    props: {
      label: 'Ceiling height',
      placeholder: '2.9',
      step: 0.1,
      description: 'Floor to ceiling in metres.',
    },
  }),
  use: blueprintField({
    schema: v.picklist(
      USES.map((item) => item.value),
      'Choose how the room will be used.',
    ),
    type: 'select',
    wrap: { frame: { index: 'E' } },
    props: { label: 'Room use', placeholder: 'Choose use', options: [...USES] },
  }),
  wall: blueprintField({
    schema: v.picklist(
      WALLS.map((item) => item.value),
      'Choose a wall finish for the drawing.',
    ),
    type: 'select',
    wrap: { frame: { index: 'F' } },
    props: { label: 'Wall finish', placeholder: 'Choose finish', options: [...WALLS] },
  }),
  notes: blueprintField({
    schema: v.optional(v.string()),
    type: 'textarea',
    wrap: { frame: { index: 'G' } },
    props: {
      label: 'Site notes',
      placeholder: 'Skylight to north, beams exposed…',
      rows: 2,
      description: 'Anything the builder should know.',
    },
  }),
});

export const definition = tie
  .schema(roomPlan)
  .fields([
    {
      type: 'grid',
      props: { columns: { base: 2, sm: 4 } },
      fields: [
        { key: 'room', span: { base: 2, sm: 4 } },
        { key: 'width', span: { base: 1, sm: 1 } },
        { key: 'depth', span: { base: 1, sm: 1 } },
        { key: 'height', span: { base: 2, sm: 2 } },
        { key: 'use', span: { base: 2, sm: 2 } },
        { key: 'wall', span: { base: 2, sm: 2 } },
        { key: 'notes', span: { base: 2, sm: 4 } },
      ],
    },
  ])
  .states(({ value: { width, depth, height }, computed }) => ({
    measurements: {
      value: computed(() =>
        statsOf(
          clampNumber(width(), 6.4, 2, 18),
          clampNumber(depth(), 4.2, 2, 16),
          clampNumber(height(), 2.9, 2, 6),
        ),
      ),
    },
  }))
  .build({
    issue: (value) => ({
      code: sheetCode(value.room, value.width, value.depth),
      room: value.room,
      area: value.measurements.area,
      width: value.width,
      depth: value.depth,
      height: value.height,
      use: value.use,
      wall: value.wall,
      notes: value.notes ?? '',
    }),
  });

const blank = assume<DeepPartial<InferInput<typeof definition>>>({
  room: undefined,
  width: undefined,
  depth: undefined,
  height: undefined,
  use: undefined,
  wall: undefined,
  notes: undefined,
});

export default function Blueprint(): JSX.Element {
  const form = createTieForm(definition, { initial: blank });
  const live = injectForm(form);
  const [showGuides, setShowGuides] = createSignal(false);
  const sheet = (): InferActionResult<typeof definition, 'issue'> | undefined =>
    live.actions.issue.result();

  const reset = (): void => {
    form.load(blank);
  };

  return (
    <section data-showcase="blueprint" class="bp-stage" aria-labelledby="bp-title">
      <style>{styles}</style>
      <Provide value={BLUEPRINT.is(live)}>
        <SheetPreview />
      </Provide>
      <div class="bp-desk">
        <div class="bp-desk-head">
          <div>
            <span class="bp-desk-kicker">Measurement schedule</span>
            <h3>Define the room</h3>
          </div>
          <Show when={!sheet()}>
            <button
              type="button"
              class={showGuides() ? 'bp-toggle is-on' : 'bp-toggle'}
              aria-pressed={showGuides() ? 'true' : 'false'}
              onClick={() => setShowGuides((current) => !current)}
            >
              <span class="bp-toggle-track" aria-hidden="true">
                <span class="bp-toggle-knob" />
              </span>
              <span>Column guides</span>
              <span class="bp-toggle-state">{showGuides() ? 'ON' : 'OFF'}</span>
            </button>
          </Show>
        </div>

        <Show
          when={sheet()}
          keyed
          fallback={
            <div class={showGuides() ? 'bp-grid-shell is-guides' : 'bp-grid-shell'}>
              <div class="bp-guides" aria-hidden="true">
                <For each={PLAN_SLICES}>
                  {(slice) => (
                    <span class="bp-guide-column">
                      <i>{String(slice).padStart(2, '0')}</i>
                    </span>
                  )}
                </For>
              </div>
              <BlueprintForm form={form} idPrefix="bp" class="bp-form" action="issue">
                <div class="bp-actions">
                  <button class="bp-submit" type="submit" disabled={live.actions.issue.pending}>
                    <span>Issue drawing</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 13h13M12 5l7 7-7 7" />
                    </svg>
                  </button>
                  <button class="bp-clear" type="button" onClick={reset}>
                    Reset sheet
                  </button>
                </div>
                <p class="bp-fineprint">
                  Demo drawing sheet. Measurements are checked before the plan is issued.
                </p>
              </BlueprintForm>
            </div>
          }
        >
          {(issued) => <IssuedPanel issued={issued} onReset={reset} />}
        </Show>

        <div class="bp-desk-foot">
          <span>Drafting desk · cyanotype 01</span>
          <span>Measured in metres</span>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};