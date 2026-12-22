var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import { TimeCapsuleArt } from './TimeCapsule/art';
import { SEALS } from './TimeCapsule/data';
import { tie, TimeForm, timeCapsuleField } from './TimeCapsule/registry';
import { capsuleOf, firstOpeningDay } from './TimeCapsule/logic';
import { SealedCapsule } from './TimeCapsule/parts';
import styles from './TimeCapsule.css?inline';

export const capsule = v.object({
  recipient: timeCapsuleField({
    schema: v.pipe(
      v.string('Who should receive this capsule?'),
      v.check((value) => value.trim().length >= 2, 'Who should receive this capsule?'),
    ),
    type: 'text',
    props: { label: 'Recipient', placeholder: 'Future me' },
  }),
  sender: timeCapsuleField({
    schema: v.pipe(
      v.string('Sign the letter with your name.'),
      v.check((value) => value.trim().length >= 2, 'Sign the letter with your name.'),
    ),
    type: 'text',
    props: { autocomplete: 'name', label: 'From', placeholder: 'Ada Lovelace' },
  }),
  date: timeCapsuleField({
    schema: v.pipe(
      v.string('Choose the day it may be opened.'),
      v.isoDate('Choose the day it may be opened.'),
    ),
    type: 'date',
    props: { label: 'Unseal on' },
  }),
  message: timeCapsuleField({
    schema: v.pipe(
      v.string('Write at least 20 characters for your future reader.'),
      v.maxLength(600, 'Keep the letter to 600 characters.'),
      v.check(
        (value) => value.trim().length >= 20,
        'Write at least 20 characters for your future reader.',
      ),
    ),
    type: 'textarea',
    wrap: { frame: { counter: true } },
    props: {
      label: 'Letter',
      description: 'Write 20 to 600 characters for your future reader.',
      placeholder: 'Dear later, I hope you kept the good trouble…',
      rows: 4,
    },
  }),
  seal: timeCapsuleField({
    schema: v.picklist(
      SEALS.map((item) => item.id),
      'Choose a wax seal.',
    ),
    type: 'radio',
    props: {
      label: 'Wax seal',
      options: SEALS.map((item) => ({ value: item.id, label: item.name })),
    },
  }),
});

const definition = tie
  .schema(capsule)
  .fields([
    { type: 'grid', props: { columns: 2 }, fields: [{ key: 'recipient' }, { key: 'sender' }] },
    { key: 'date' },
    { key: 'message' },
    { key: 'seal' },
  ])
  .states(() => ({
    date: {
      check: (value) => {
        return value < firstOpeningDay() ? 'The opening date must be in the future.' : undefined;
      },
    },
  }))
  .defaults({ recipient: '', sender: '', date: '', message: '', seal: 'crimson' })
  .actions({ seal: (value) => capsuleOf(value) })
  .build();

export default function TimeCapsule(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const sealed = (): InferActionResult<typeof definition, 'seal'> | undefined =>
    live.actions.seal.result();

  const reset = (): void => {
    form.reset();
  };

  return (
    <section data-showcase="timecapsule" class="time-stage" aria-labelledby="time-title">
      <style>{styles}</style>
      <TimeCapsuleArt value={live.state.value()} />
      <div class="time-panel">
        <Show
          when={sealed()}
          keyed
          fallback={
            <>
              <header class="time-head">
                <span class="time-kicker">WRITE AHEAD</span>
                <h2 id="time-title">Send a letter to later.</h2>
                <p>Seal words today and set the year they come back to you.</p>
              </header>
              <TimeForm form={form} idPrefix="time" action="seal" class="time-form">
                <div class="time-actions">
                  <button type="submit" class="time-submit" disabled={live.actions.seal.pending}>
                    Seal the capsule
                  </button>
                  <button type="button" class="time-clear" onClick={reset}>
                    Start fresh
                  </button>
                </div>
              </TimeForm>
            </>
          }
        >
          {(kept) => <SealedCapsule sealed={kept} onReset={reset} />}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};