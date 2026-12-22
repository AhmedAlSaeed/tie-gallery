var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import styles from './Press.css?inline';
import { INK_OPTIONS, INKS, PAPER_OPTIONS, PAPERS, SIZE_OPTIONS, SIZES } from './Press/data';
import { dataOf } from '../plugins/data-of';
import { printCode, printTotal } from './Press/logic';
import { Docket, OrderFoot, OrderHead, PosterPreview } from './Press/parts';
import { PressForm, tie } from './Press/registry';

export const definition = tie
  .fields([
    {
      type: 'grid',
      props: { columns: { base: 2, sm: 4 } },
      fields: [
        {
          key: 'headline',
          span: { base: 2, sm: 4 },
          schema: v.pipe(
            v.string('Set the poster headline.'),
            v.check((value) => value.trim().length > 0, 'Set the poster headline.'),
            v.maxLength(32, 'Keep the headline to 32 characters.'),
          ),
          type: 'text',
          wrap: { frame: { tag: '01 · TYPE' } },
          props: {
            label: 'Poster headline',
            placeholder: 'LOUD TYPE',
            description: 'The biggest words on the print.',
          },
        },
        {
          key: 'subline',
          span: { base: 2, sm: 2 },
          schema: v.pipe(
            v.string('Add a subline for the poster.'),
            v.check((value) => value.trim().length > 0, 'Add a subline for the poster.'),
            v.maxLength(64, 'Keep the subline to 64 characters.'),
          ),
          type: 'text',
          wrap: { frame: { tag: '02 · LINE' } },
          props: {
            label: 'Subline',
            placeholder: 'A festival for letters',
            description: 'Small caps under the headline.',
          },
        },
        {
          key: 'copies',
          span: { base: 1, sm: 1 },
          schema: v.pipe(
            v.number('Enter how many copies to print.'),
            v.integer('Print runs use whole copies.'),
            v.minValue(25, 'Print runs are 25 to 500 copies.'),
            v.maxValue(500, 'Print runs are 25 to 500 copies.'),
          ),
          type: 'number',
          wrap: { frame: { tag: '03 · RUN' } },
          props: {
            label: 'Print run',
            placeholder: '120',
            step: 5,
            description: 'Numbered copies.',
          },
        },
        {
          key: 'size',
          span: { base: 1, sm: 1 },
          schema: v.picklist(
            SIZE_OPTIONS.map((item) => item.value),
            'Choose a paper size.',
          ),
          type: 'select',
          wrap: { frame: { tag: '04 · SHEET' } },
          props: { label: 'Paper size', placeholder: 'Choose size', options: SIZE_OPTIONS },
        },
        {
          key: 'paper',
          span: { base: 1, sm: 2 },
          schema: v.picklist(
            PAPER_OPTIONS.map((item) => item.value),
            'Pick a paper stock for the run.',
          ),
          type: 'radio',
          wrap: { frame: { tag: '05 · STOCK' } },
          props: { label: 'Paper stock', options: PAPER_OPTIONS },
        },
        {
          key: 'ink',
          span: { base: 1, sm: 2 },
          schema: v.picklist(
            INK_OPTIONS.map((item) => item.value),
            'Pick an ink colour for the press.',
          ),
          type: 'radio',
          wrap: { frame: { tag: '06 · INK' } },
          props: { label: 'Ink colour', options: INK_OPTIONS },
        },
      ],
    },
  ])
  .states(({ value: { copies }, option, computed }) => ({
    total: {
      value: computed(() =>
        printTotal(
          copies() ?? 0,
          dataOf(option('size'), SIZES[1]),
          dataOf(option('paper'), PAPERS[0]),
          dataOf(option('ink'), INKS[0]),
        ),
      ),
    },
  }))
  .actions({
    order: (value, { option }) => {
      const copies = value.copies;
      const size = dataOf(option('size'), SIZES[1]);
      const paper = dataOf(option('paper'), PAPERS[0]);
      const ink = dataOf(option('ink'), INKS[0]);
      return {
        code: printCode(value.headline, size.value, copies),
        headline: value.headline,
        subline: value.subline,
        copies,
        size: size.value,
        paper: paper.value,
        paperLabel: paper.label,
        paperNote: paper.note,
        ink: ink.value,
        inkLabel: ink.label,
        sizeLabel: size.label,
        total: value.total,
      };
    },
  })
  .build();

export default function Press(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const order = (): InferActionResult<typeof definition, 'order'> | undefined =>
    live.actions.order.result();
  const paper = createMemo(() => dataOf(live.option('paper'), PAPERS[0]));
  const ink = createMemo(() => dataOf(live.option('ink'), INKS[0]));
  const size = createMemo(() => dataOf(live.option('size'), SIZES[1]));
  const headline = (): string => live.value.headline()?.trim() || 'YOUR HEADLINE';
  const subline = (): string =>
    live.value.subline()?.trim() || 'Two-colour risograph · studio print';
  const copiesLabel = (): string => String(live.value.copies() ?? '—');

  const reset = (): void => {
    form.reset();
  };

  return (
    <section data-showcase="press" class="pr-stage" aria-labelledby="pr-title">
      <style>{styles}</style>
      <PosterPreview
        paper={paper()}
        ink={ink()}
        size={size()}
        headline={headline()}
        subline={subline()}
        copiesLabel={copiesLabel()}
      />
      <div class="pr-order">
        <OrderHead />
        <Show
          when={order()}
          keyed
          fallback={
            <>
              <p class="pr-intro">
                Set the type, choose paper and ink, then send a bright two-colour poster to press.
              </p>
              <PressForm form={form} idPrefix="pr" class="pr-form" action="order">
                <div class="pr-form-foot">
                  <div class="pr-estimate">
                    <span>Estimated run</span>
                    <strong>CHF {live.value.total()}</strong>
                  </div>
                  <div class="pr-actions">
                    <button class="pr-submit" type="submit" disabled={live.actions.order.pending}>
                      <span>Send to press</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h13M12 5l7 7-7 7" />
                      </svg>
                    </button>
                    <button class="pr-clear" type="button" onClick={reset}>
                      Clear docket
                    </button>
                  </div>
                </div>
                <p class="pr-fineprint">
                  Demo print order. Validation checks the headline, run, size, stock and ink before
                  anything reaches the press.
                </p>
              </PressForm>
            </>
          }
        >
          {(placed) => <Docket held={placed} onReset={reset} />}
        </Show>
        <OrderFoot />
      </div>
    </section>
  );
}
`;export{e as default};