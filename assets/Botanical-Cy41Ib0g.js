var e=`/** @jsxImportSource @solidjs/web */
import { type InferInput } from '@tiekit/form';
import { type DeepPartial } from '@tiekit/core';
import { assume } from '@tiekit/core';
import { createSignal, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as v from 'valibot';
import { type InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm, Provide } from '@tiekit/form-solid';
import styles from './Botanical.css?inline';
import { habitatOptions, SAMPLE, WRAP, type WrapStyle } from './Botanical/data';
import { codeOf } from './Botanical/logic';
import { dataOf } from '../plugins/data-of';
import { FiledLabel, HerbariumSheet, PassportFoot, PassportHead } from './Botanical/parts';
import { BotanicalForm, botanicalConfig, botanicalField, tie } from './Botanical/registry';

const UNRECORDED = 'Unrecorded';

const specimen = v.object({
  taxon: botanicalField({
    schema: v.pipe(
      v.string('Write the botanical name of this specimen.'),
      v.check((value) => value.trim().length > 0, 'Write the botanical name of this specimen.'),
      v.check(
        (value) => value.trim().length >= 3,
        'A botanical name needs at least three letters.',
      ),
    ),
    type: 'text',
    wrap: { frame: { fault: 'Nomenclature incomplete', index: '01' } },
    props: {
      label: 'Botanical name',
      placeholder: 'Magnolia grandiflora',
      description: 'The Latin binomial written on the permanent label.',
    },
  }),
  collector: botanicalField({
    schema: v.pipe(
      v.string('Sign the sheet with your collector name.'),
      v.check((value) => value.trim().length > 0, 'Sign the sheet with your collector name.'),
      v.check((value) => value.trim().length >= 2, 'Give both initials or a full name.'),
    ),
    type: 'text',
    wrap: { frame: { fault: 'Collector unnamed', index: '02' } },
    props: {
      label: 'Collected by',
      placeholder: 'E. M. Hartwell',
      description: 'The botanist who pressed this specimen.',
    },
  }),
  habitat: botanicalField({
    schema: v.picklist(
      habitatOptions.map((item) => item.value),
      'Choose the habitat where it was growing.',
    ),
    type: 'select',
    wrap: { frame: { fault: 'Habitat unrecorded', index: '03' } },
    props: { label: 'Habitat', placeholder: 'Choose a habitat', options: [...habitatOptions] },
  }),
  notes: botanicalField({
    schema: v.pipe(
      v.string('Add at least eight characters of field notes.'),
      v.check((value) => value.trim().length >= 8, 'Add at least eight characters of field notes.'),
    ),
    type: 'textarea',
    wrap: { frame: { fault: 'Field note too brief', index: '04' } },
    props: {
      label: 'Field note',
      placeholder: 'Leaf shape, scent, soil, companions…',
      rows: 3,
      description: 'A short note on where and how the plant was found.',
    },
  }),
});

export const definition = tie
  .schema(specimen)
  .fields([
    {
      type: 'section',
      props: { title: 'Specimen details' },
      fields: [{ key: 'taxon' }, { key: 'collector' }, { key: 'habitat' }, { key: 'notes' }],
    },
  ])
  .build({
    press: (value, { option }) => ({
      code: codeOf(value.taxon, value.collector),
      taxon: value.taxon,
      collector: value.collector,
      habitat: dataOf(option('habitat'), { label: UNRECORDED }).label,
      notes: value.notes,
    }),
  });

await botanicalConfig.preload(definition);

const blank = assume<DeepPartial<InferInput<typeof definition>>>({
  taxon: undefined,
  collector: undefined,
  habitat: undefined,
  notes: undefined,
});

export default function Botanical(): JSX.Element {
  const form = createTieForm(definition, { initial: blank });
  const live = injectForm(form);
  const [wrapStyle, setWrapStyle] = createSignal<WrapStyle>('ornate');
  const filed = (): InferActionResult<typeof definition, 'press'> | undefined =>
    live.actions.press.result();
  const valid = (): boolean => live.state.valid();
  const taxon = (): string => live.value.taxon()?.trim() || 'Unnamed specimen';
  const collector = (): string => live.value.collector()?.trim() || 'To be recorded';
  const habitat = (): string => dataOf(live.option('habitat'), { label: UNRECORDED }).label;
  const notes = (): string => live.value.notes()?.trim() || 'No field note entered yet.';

  const loadSample = (): void => {
    form.load(SAMPLE);
  };

  const reset = (): void => {
    form.load(blank);
  };

  return (
    <section data-showcase="botanical" class="bot-stage" aria-labelledby="bot-title">
      <style>{styles}</style>
      <HerbariumSheet
        valid={valid()}
        taxon={taxon()}
        collector={collector()}
        habitat={habitat()}
        notes={notes()}
        code={filed()?.code ?? 'HB — — —'}
      />
      <Provide value={WRAP.is(wrapStyle())}>
        <div class="bot-passport">
          <PassportHead wrapStyle={wrapStyle()} setWrapStyle={setWrapStyle} />
          <Show
            when={filed()}
            keyed
            fallback={
              <>
                <p class="bot-intro">
                  Enter the collection details and we will press a permanent label for the herbarium
                  sheet. Ornate surrounds each field in inked borders; Minimal strips the frame
                  away.
                </p>
                <BotanicalForm form={form} idPrefix="bot" class="bot-form" action="press">
                  <div class="bot-actions">
                    <button class="bot-submit" type="submit" disabled={live.actions.press.pending}>
                      <span>Submit specimen</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h13M12 5l7 7-7 7" />
                      </svg>
                    </button>
                    <button class="bot-secondary" type="button" onClick={loadSample}>
                      Load sample data
                    </button>
                  </div>
                </BotanicalForm>
                <p class="bot-fineprint">
                  Every correction appears in handwriting beneath its field. Toggle the wrapper
                  freely — your typing stays put.
                </p>
              </>
            }
          >
            {(held) => <FiledLabel held={held} onReset={reset} />}
          </Show>
          <PassportFoot />
        </div>
      </Provide>
    </section>
  );
}
`;export{e as default};