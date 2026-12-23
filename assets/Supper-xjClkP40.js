var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createMemo, createSignal, For, onCleanup, onSettled } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm, Provide } from '@tiekit/form-solid';
import styles from './Supper.css?inline';
import { method, pantry } from './Supper/data';
import { energyOf, minutesOf, plateUp, seatWord, weigh } from './Supper/logic';
import { Pan } from './Supper/pan';
import { SupperForm, tie } from './Supper/registry';
import { schema } from './Supper/schema';
import { serveFrom, SERVE_TIME } from './Supper/serve';
import { TABLE } from './Supper/token';

const definition = tie
  .schema(schema)
  .fields([
    { key: 'totalMinutes', type: 'stretch', hidden: true },
    { key: 'totalKcal', type: 'stretch', hidden: true },
    {
      key: 'ingredients',
      type: 'list',
      props: {
        look: 'bowls',
        label: 'Ingredients for one person',
        frameClassName: 'ah-place-bowls',
      },
      fields: [
        { key: 'name', type: 'words', hidden: true },
        { key: 'amount', type: 'amount', props: { label: 'Amount for one', min: 0 } },
        { key: 'unit', type: 'words', hidden: true },
        { key: 'energy', type: 'amount', hidden: true },
      ],
    },
    {
      key: 'servings',
      type: 'plates',
      props: { label: 'Plates on the table', frameClassName: 'ah-place-plates' },
    },
    {
      key: 'steps',
      type: 'list',
      props: {
        look: 'method',
        label: 'Method, in cooking order',
        frameClassName: 'ah-place-method',
      },
      fields: [
        { key: 'step', type: 'words', props: { label: 'Step', frameClassName: 'ah-wording' } },
        { key: 'minutes', type: 'stretch', props: { label: 'Minutes' } },
        { key: 'art', type: 'words', hidden: true },
      ],
    },
  ])
  .defaults({ servings: 2, ingredients: [...pantry], steps: [...method] })
  .states(({ value: { steps, ingredients, servings }, computed }) => ({
    totalMinutes: { value: computed(() => minutesOf(steps() ?? [])) },
    totalKcal: { value: computed(() => energyOf(ingredients() ?? [], servings() ?? 1)) },
  }))
  .actions({ serve: (value) => plateUp(value) })
  .build();

export default function Supper(): JSX.Element {
  const form = createTieForm(definition);
  const { value } = injectForm(form);
  const servings = () => value.servings() ?? 1;
  const rows = () => value.ingredients() ?? [];
  const [served, setServed] = createSignal(false);
  const [meal, setMeal] = createSignal<InferActionResult<typeof definition, 'serve'>>();
  const seats: Element[] = [];
  let pan: Element | undefined;
  let stop = (): void => {};
  const recipe = createMemo(() => JSON.stringify([servings(), rows(), value.steps()]));
  createEffect(
    recipe,
    () => {
      stop();
      setServed(false);
      setMeal(undefined);
    },
    { defer: true },
  );
  onCleanup(
    form.actions.serve.listen((outcome) => {
      if (!outcome.ok) return;
      stop();
      setMeal(outcome.result);
      setServed(true);
      stop = serveFrom(pan, seats.slice(0, outcome.result.servings));
    }),
  );
  let root: HTMLElement | undefined;
  onSettled(() => {
    if (root === undefined) return;
    let shown = true;
    const settle = (): void => {
      if (root !== undefined) root.dataset['resting'] = String(document.hidden || !shown);
    };
    const watcher =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(([entry]) => {
            shown = entry?.isIntersecting ?? true;
            settle();
          })
        : undefined;
    watcher?.observe(root);
    document.addEventListener('visibilitychange', settle);
    return () => {
      watcher?.disconnect();
      document.removeEventListener('visibilitychange', settle);
      stop();
    };
  });

  return (
    <section
      class="ah-stage"
      aria-label="Supper table"
      data-served={served() ? '' : undefined}
      style={{ '--serve-time': \`\${SERVE_TIME}ms\` }}
      ref={(element) => {
        root = element;
      }}
    >
      <style>{styles}</style>
      <div class="ah-light" aria-hidden="true" />
      <Provide
        value={TABLE.is({
          served: served(),
          ingredients: rows(),
          steps: value.steps() ?? [],
          seat: (index, element) => {
            seats[index] = element;
          },
        })}
      >
        <SupperForm form={form} idPrefix="supper" action="serve" layoutStyle="none" class="ah-form">
          <h3 class="ah-title">
            Lemon rice <span>for {seatWord(servings())}</span>
          </h3>
          <Pan
            rows={rows()}
            servings={servings()}
            served={served()}
            ref={(element) => {
              pan = element;
            }}
          />
          <aside class="ah-shop" aria-label="Shopping list">
            <h4>To buy</h4>
            <ul>
              <For each={rows()} keyed={false}>
                {(row) => (
                  <li>
                    <b>{weigh((row().amount || 0) * servings(), row().unit)}</b>
                    <span>{row().name}</span>
                  </li>
                )}
              </For>
            </ul>
          </aside>
          <div class="ah-runner" aria-hidden="true" />
          <div class="ah-board" aria-hidden="true" />
          <p class="ah-sum">
            <span>
              <b>{value.totalMinutes()}</b> minutes
            </span>
            <span>
              <b>{value.totalKcal()}</b> kcal in the pan
            </span>
          </p>
          <button type="submit" class="ah-serve">
            {served() ? 'Serve again' : 'Serve supper'}
          </button>
        </SupperForm>
      </Provide>
      <p class="ah-sr" role="status">
        {meal() === undefined
          ? ''
          : \`Supper for \${seatWord(meal()?.servings ?? 1)} is served, \${meal()?.each} kcal a plate.\`}
      </p>
    </section>
  );
}
`;export{e as default};