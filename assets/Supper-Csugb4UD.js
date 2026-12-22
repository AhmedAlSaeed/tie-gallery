var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Supper/registry';
import styles from './Supper.css?inline';

import { For } from 'solid-js';
import * as z from 'zod';
const definition = tie
  .schema(
    z.object({
      servings: z.number(),
      totalMinutes: z.number(),
      totalKcal: z.number(),
      ingredients: z.array(
        z.object({
          name: z.string(),
          amount: z.number().positive(),
          unit: z.string(),
          energy: z.number().nonnegative(),
        }),
      ),
      steps: z.array(z.object({ step: z.string(), minutes: z.number() })),
    }),
  )
  .fields([
    { key: 'totalMinutes', type: 'number', hidden: true },
    { key: 'totalKcal', type: 'number', hidden: true },
    { key: 'servings', type: 'slider', props: { label: 'Servings', min: 1, max: 12 } },
    {
      key: 'ingredients',
      type: 'list',
      props: {
        label: 'Ingredients per serving',
        rowText: 'name',
        description: 'Enter amounts for one person. The shopping list scales automatically.',
      },
      fields: [
        { key: 'name', type: 'text', props: { label: 'Ingredient' } },
        { key: 'amount', type: 'number', props: { label: 'Amount', min: 0, step: 0.5 } },
        { key: 'unit', type: 'text', props: { label: 'Unit' } },
        { key: 'energy', type: 'number', props: { label: 'kcal per unit', min: 0, step: 0.1 } },
      ],
    },
    {
      key: 'steps',
      type: 'list',
      props: { label: 'Method', rowText: 'step' },
      fields: [
        { key: 'step', type: 'text', props: { label: 'Instruction' } },
        { key: 'minutes', type: 'number', props: { label: 'Minutes', min: 1 } },
      ],
    },
  ])
  .defaults({
    servings: 2,
    ingredients: [
      { name: 'rice', amount: 75, unit: 'g', energy: 3.6 },
      { name: 'stock', amount: 160, unit: 'ml', energy: 0 },
      { name: 'oil', amount: 1, unit: 'tsp', energy: 40 },
      { name: 'lemon', amount: 0.5, unit: 'whole', energy: 20 },
    ],
    steps: [
      { step: 'Toast rice in olive oil', minutes: 3 },
      { step: 'Add stock and simmer covered', minutes: 18 },
      { step: 'Fold in lemon zest', minutes: 1 },
    ],
  })
  .states(({ value: { steps, ingredients, servings }, computed }) => ({
    totalMinutes: {
      value: computed(() => steps()?.reduce((sum, row) => sum + (row.minutes ?? 0), 0) ?? 0),
    },
    totalKcal: {
      value: computed(() =>
        Math.round(
          (ingredients()?.reduce((sum, row) => sum + (row.amount ?? 0) * (row.energy ?? 0), 0) ??
            0) * (servings() ?? 1),
        ),
      ),
    },
  }))
  .build();
export default function Supper() {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const v = live.value;
  const n = () => v.servings() ?? 1;
  return (
    <section class="gp-supper" aria-labelledby="supper-title">
      <style>{styles}</style>
      <header>
        <small>Scale a lemon rice supper for the table.</small>
        <h2 id="supper-title">Apron hour</h2>
        <strong>{n()} servings</strong>
        <For each={v.ingredients()} fallback={<p>Add ingredients for a shopping list.</p>}>
          {(row) => (
            <p>
              {(row.amount ?? 0) * n()} {row.unit} {row.name}
            </p>
          )}
        </For>
        <ol>
          <For each={v.steps()} fallback={<li>Add a step to build the method.</li>}>
            {(row, i) => (
              <li>
                <span>
                  {i() + 1}. {row.step || 'Untitled step'} · {row.minutes ?? 0} min
                </span>
                <button
                  type="button"
                  aria-label={'Earlier · step ' + (i() + 1)}
                  disabled={i() === 0}
                  onClick={() => form.list('steps').move(i(), i() - 1)}
                >
                  Earlier
                </button>
                <button
                  type="button"
                  disabled={i() + 1 === (v.steps()?.length ?? 0)}
                  aria-label={'Later · step ' + (i() + 1)}
                  onClick={() => form.list('steps').move(i(), i() + 1)}
                >
                  Later
                </button>
              </li>
            )}
          </For>
        </ol>
        <output>
          {v.totalMinutes()} min · {v.totalKcal()} kcal total
        </output>
      </header>
      <TieForm form={form} idPrefix="supper" />
    </section>
  );
}
`;export{e as default};