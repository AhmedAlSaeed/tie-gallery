var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { injectForm, createTieForm } from '@tiekit/form-solid';
import * as z from 'zod';
import styles from './Synth.css?inline';
import { SynthArt } from './Synth/art';
import type { InferActionResult } from '@tiekit/form';
import { shapes } from './Synth/data';
import { savePatch, shapeById } from './Synth/logic';
import { SynthHead, SynthSaved } from './Synth/parts';
import { SynthForm, tie } from './Synth/registry';

export const definition = tie
  .fields([
    {
      key: 'name',
      type: 'text',
      schema: z
        .string('Name the patch with at least 2 characters.')
        .refine((value) => value.trim().length >= 2, 'Name the patch with at least 2 characters.'),
      props: {
        label: 'Patch name',
        description: 'Name the sound so you can identify the saved patch.',
        placeholder: 'Acid Orchard',
      },
    },
    {
      key: 'shape',
      type: 'shape',
      schema: z
        .string('Choose an oscillator shape.')
        .refine((value) => shapes.some((item) => item.id === value), 'Choose an oscillator shape.'),
      props: {
        label: 'Oscillator shape',
        options: shapes.map((item) => ({ value: item.id, label: item.name })),
      },
    },
    {
      type: 'sliders',
      fields: [
        {
          key: 'cutoff',
          type: 'level',
          schema: z
            .number('Keep cutoff between 0 and 100.')
            .int('Use a whole number for cutoff.')
            .min(0, 'Keep cutoff between 0 and 100.')
            .max(100, 'Keep cutoff between 0 and 100.'),
          wrap: { frame: { unit: 'Hz' } },
          props: { label: 'Filter cutoff' },
        },
        {
          key: 'resonance',
          type: 'level',
          schema: z
            .number('Keep resonance between 0 and 100.')
            .int('Use a whole number for resonance.')
            .min(0, 'Keep resonance between 0 and 100.')
            .max(100, 'Keep resonance between 0 and 100.'),
          wrap: { frame: { unit: '%' } },
          props: { label: 'Resonance' },
        },
        {
          key: 'delay',
          type: 'level',
          schema: z
            .number('Keep echo between 0 and 100.')
            .int('Use a whole number for echo.')
            .min(0, 'Keep echo between 0 and 100.')
            .max(100, 'Keep echo between 0 and 100.'),
          wrap: { frame: { unit: 'ms' } },
          props: { label: 'Echo' },
        },
        { key: 'overdrive', type: 'overdrive', schema: z.boolean(), props: { label: 'Overdrive' } },
      ],
    },
  ])
  .defaults({ shape: 'saw', cutoff: 58, resonance: 32, delay: 24, overdrive: false })
  .actions({ save: (value) => savePatch(value) })
  .build();

export default function Synth(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const saved = (): InferActionResult<typeof definition, 'save'> | undefined =>
    live.actions.save.result();
  const shape = createMemo(() => shapeById(live.value.shape()));

  const reset = (): void => {
    form.reset();
  };

  return (
    <section data-showcase="synth" class="synth-stage" aria-labelledby="synth-title">
      <style>{styles}</style>
      <div class="synth-panel">
        <SynthHead />
        <Show
          when={saved()}
          fallback={
            <SynthForm
              form={form}
              idPrefix="synth"
              action="save"
              layoutStyle="none"
              class="synth-form"
            >
              <div class="synth-actions">
                <button type="submit" class="synth-submit" disabled={live.actions.save.pending}>
                  Save patch
                </button>
                <button type="button" class="synth-clear" onClick={reset}>
                  Reset panel
                </button>
              </div>
            </SynthForm>
          }
        >
          {(patch) => <SynthSaved patch={patch()} onReset={reset} />}
        </Show>
      </div>
      <SynthArt
        shape={shape()}
        cutoff={live.value.cutoff()}
        resonance={live.value.resonance()}
        delay={live.value.delay()}
        overdrive={live.value.overdrive()}
      />
    </section>
  );
}
`;export{e as default};