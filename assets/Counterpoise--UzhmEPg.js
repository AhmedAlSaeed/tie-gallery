var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import styles from './Counterpoise.css?inline';
import {
  badWeight,
  isLevel,
  LENGTH,
  MAX_ARMS,
  STUFFS,
  tiltsOf,
  troubleWith,
  type Mobile,
  type Stuff,
} from './Counterpoise/balance';
import { CounterpoiseForm, tie } from './Counterpoise/registry';
import { createRig, RigContext, Room } from './Counterpoise/scene';

const piece = tie
  .fields([
    { key: 'stuff', type: 'stuff', schema: z.enum(STUFFS), props: { label: 'Made of' } },
    {
      key: 'grams',
      type: 'grams',
      wrap: 'none',
      schema: z.number().int().min(1).max(12),
      props: { label: 'Weight' },
    },
  ])
  .states(({ value }) => ({
    grams: { check: (grams) => badWeight({ stuff: value.stuff(), grams }) },
  }))
  .defaults({ stuff: 'tin', grams: 4 })
  .build();

const arm = tie
  .fields([
    { key: 'piece', mount: piece },
    {
      key: 'hold',
      type: 'rod',
      wrap: 'none',
      schema: z
        .number()
        .min(1)
        .max(LENGTH - 1),
      props: { label: 'Rod' },
      defaultValue: LENGTH / 2,
    },
  ])
  .build();

const mobile = tie
  .fields([
    { key: 'arms', mount: tie.list(arm, { min: 1, max: MAX_ARMS }) },
    { type: 'tail', fields: [{ key: 'last', mount: piece }] },
    {
      type: 'card',
      fields: [
        { key: 'title', type: 'text', required: true, props: { label: 'Name of the mobile' } },
      ],
    },
  ])
  .states(({ value, computed, index }) => ({
    weight: {
      value: computed(() =>
        (value.arms() ?? []).reduce(
          (sum, row) => sum + (row.piece?.grams ?? 0),
          value.last.grams() ?? 0,
        ),
      ),
    },
    'arms[].hold': {
      check: () =>
        troubleWith({ arms: value.arms() ?? [], last: value.last() ?? {} }, index(value.arms.row)),
    },
  }))
  .actions({ hang: (value) => value })
  .build();

const of = (stuff: Stuff, grams: number) => ({ stuff, grams });
const START = {
  arms: [
    { piece: of('tin', 6), hold: 6 },
    { piece: of('paper', 3), hold: 8 },
    { piece: of('glass', 5), hold: 4.5 },
  ],
  last: of('brass', 7),
};

export default function Counterpoise(): JSX.Element {
  const form = createTieForm(mobile, { initial: START });
  const live = injectForm(form);
  const hung = () => live.actions.hang.result();
  const now = (): Mobile =>
    hung() ?? { arms: live.value.arms() ?? [], last: live.value.last() ?? {} };
  const rig = createRig(now, () => hung() !== undefined);
  const tipping = () => tiltsOf(now()).filter((tilt) => !isLevel(tilt)).length;
  const said = (): string => {
    if (tipping() === 0) return \`All level. \${live.value.weight() ?? 0} g on one hook.\`;
    return \`\${tipping()} of \${now().arms.length} arms \${tipping() === 1 ? 'tips' : 'tip'}.\`;
  };

  return (
    <section
      class="cp-stage"
      aria-label="A room with a hanging mobile"
      data-hung={hung() === undefined ? undefined : ''}
      ref={rig.watch}
    >
      <style>{styles}</style>
      <RigContext value={rig}>
        <Room />
        <Show
          when={hung()}
          fallback={
            <CounterpoiseForm
              form={form}
              idPrefix="counterpoise"
              action="hang"
              layoutStyle="none"
              class="cp-form"
            >
              <div class="cp-done">
                <p class="cp-said" role="status">
                  {said()}
                </p>
                <button type="submit" class="cp-go" disabled={live.actions.hang.pending}>
                  Hang it
                </button>
              </div>
            </CounterpoiseForm>
          }
        >
          {(done) => (
            <div class="cp-hung">
              <div class="cp-card" ref={focusReceipt(form)}>
                <p class="cp-title">{done().title}</p>
                <p class="cp-facts">
                  {[...new Set([...done().arms.map((row) => row.piece.stuff), done().last.stuff])]
                    .join(', ')
                    .replace(/^./, (first) => first.toUpperCase())}{' '}
                  on {done().arms.length === 1 ? 'one rod' : \`\${done().arms.length} rods\`}.{' '}
                  {done().weight} g, all from one hook.
                </p>
                <button
                  type="button"
                  class="cp-go"
                  onClick={() => restartForm(form, { reset: () => form.load(START) })}
                >
                  Make another
                </button>
              </div>
            </div>
          )}
        </Show>
      </RigContext>
    </section>
  );
}
`;export{e as default};