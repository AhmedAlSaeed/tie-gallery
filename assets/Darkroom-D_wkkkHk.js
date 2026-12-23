var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { sizeText } from '@tiekit/form/primitives';
import { withUploads } from '@tiekit/form/uploads';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import styles from './Darkroom.css?inline';
import { Safelight, Shelf } from './Darkroom/art';
import { contactSheet, develop, samplePrint } from './Darkroom/lab';
import { DarkroomForm, tie } from './Darkroom/registry';
import { schema } from './Darkroom/schema';

const roll = tie
  .schema(schema)
  .fields([
    { key: 'light', type: 'lamp', props: { label: 'Room light' } },
    {
      key: 'prints',
      type: 'list',
      props: { label: 'Prints on the line', frameClassName: 'dr-prints' },
      fields: [
        {
          type: 'slot',
          fields: [
            { key: 'sheet', type: 'sheet', props: { label: 'Photograph' } },
            {
              key: 'caption',
              type: 'margin',
              props: { label: 'Caption', placeholder: 'Caption', frameClassName: 'dr-margin' },
            },
          ],
        },
      ],
    },
    {
      key: 'roll',
      type: 'title',
      props: { label: 'Roll title', placeholder: 'Name the roll', frameClassName: 'dr-roll' },
    },
  ])
  .defaults({
    roll: 'Harbour, late',
    light: false,
    prints: [
      { sheet: samplePrint('lighthouse'), caption: 'Lighthouse' },
      { sheet: samplePrint('pines'), caption: 'Pine ridge' },
    ],
  })
  .actions({ hang: (value) => contactSheet(value) })
  .build();

const definition = withUploads(roll, { 'prints.0.sheet': develop });

export default function Darkroom(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const lit = () => live.value.light() === true;
  const again = (): void => restartForm(form);

  return (
    <section
      class="dr-stage"
      aria-label="Darkroom with a drying line"
      data-lit={lit() ? '' : undefined}
    >
      <style>{styles}</style>
      <div class="dr-wall" aria-hidden="true">
        <Safelight />
        <Shelf />
      </div>
      <Show
        when={live.actions.hang.result()}
        fallback={
          <DarkroomForm
            form={form}
            idPrefix="darkroom"
            action="hang"
            layoutStyle="none"
            class="dr-form"
          >
            <div class="dr-desk">
              <button type="submit" class="dr-go" disabled={live.actions.hang.pending}>
                {live.actions.hang.pending ? 'Waiting on the bath' : 'Hang the roll'}
              </button>
            </div>
          </DarkroomForm>
        }
      >
        {(done) => (
          <div class="dr-contact" ref={focusReceipt(form)}>
            <p class="dr-contact-roll">{done().roll}</p>
            <ol class="dr-contact-frames">
              <For each={done().frames}>
                {(frame, index) => (
                  <li>
                    <img src={frame.url} alt="" />
                    <span>
                      <b>{index() + 1}</b> {frame.caption}
                    </span>
                  </li>
                )}
              </For>
            </ol>
            <p class="dr-contact-note">
              Contact sheet: {done().frames.length}{' '}
              {done().frames.length === 1 ? 'frame' : 'frames'}, {sizeText(done().bytes)} on the
              shelf.
            </p>
            <button type="button" class="dr-go" onClick={again}>
              Load a new roll
            </button>
          </div>
        )}
      </Show>
    </section>
  );
}
`;export{e as default};