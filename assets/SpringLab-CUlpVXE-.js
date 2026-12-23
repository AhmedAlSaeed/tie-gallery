var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, onCleanup, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createFormAction, createTieForm } from '@tiekit/form-solid';
import styles from './SpringLab.css?inline';
import type { Marked } from './SpringLab/data';
import { paper } from './SpringLab/definition';
import { EXAM, MARKING } from './SpringLab/exam';
import { createBench } from './SpringLab/logic';
import { Bench, PaperHead, ResultPanel } from './SpringLab/parts';
import { SpringForm } from './SpringLab/registry';
import { closeSitting, gradePaper, openSitting } from './SpringLab/remote';

export default function SpringLab(): JSX.Element {
  const form = createTieForm(paper);
  const bench = createBench();
  const [marked, setMarked] = createSignal<Marked>();
  const [sittingId, setSittingId] = createSignal('');

  let disposed = false;
  onCleanup(() => {
    disposed = true;
    if (sittingId() !== '') void closeSitting(sittingId());
  });

  const begin = async (): Promise<void> => {
    const id = await openSitting();
    if (disposed) {
      void closeSitting(id);
      return;
    }
    setSittingId(id);
  };

  void begin();

  const mark = (result: Marked | undefined): void => {
    setMarked(result);
    form.provide(
      EXAM.patch({
        verdicts: Object.fromEntries(
          result?.verdicts.map((verdict) => [verdict.id, verdict]) ?? [],
        ),
      }),
    );
  };

  form.provide(
    MARKING.is({
      clear: () => {
        if (marked() !== undefined) mark(undefined);
      },
    }),
  );

  const grade = createFormAction(form, (value) => gradePaper(sittingId(), value), {
    clearOnEdit: true,
    onOutcome: (outcome) => {
      if (outcome.ok) mark(outcome.result);
    },
  });

  const retry = (): void => {
    form.reset();
    mark(undefined);
    void closeSitting(sittingId());
    void begin();
  };

  return (
    <section class="spl-stage" aria-labelledby="spl-title">
      <style>{styles}</style>
      <Bench bench={bench} />

      <div class="spl-paper">
        <PaperHead />

        <SpringForm form={form} idPrefix="spl" class="spl-form" action={grade}>
          <div class="spl-form-actions">
            <button class="spl-submit" type="submit" disabled={grade.pending}>
              Grade paper
            </button>
            <button class="spl-retry" type="button" onClick={retry}>
              Retry paper
            </button>
          </div>

          <Show when={marked()}>{(result) => <ResultPanel result={result()} />}</Show>
        </SpringForm>
      </div>
    </section>
  );
}
`;export{e as default};