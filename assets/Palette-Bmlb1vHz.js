var e=`/** @jsxImportSource @solidjs/web */
import { flush, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, focusReceipt, injectForm } from '@tiekit/form-solid';
import * as v from 'valibot';
import styles from './Palette.css?inline';
import { harmonyChoices, moodChoices } from './Palette/data';
import { buildPalette, normaliseHex, paletteCode } from './Palette/logic';
import { PaletteArt } from './Palette/art';
import { PaletteResult } from './Palette/parts';
import { PaletteForm, paletteField, paletteTie } from './Palette/registry';

const paletteSchema = v.object({
  brand: paletteField({
    schema: v.pipe(
      v.string('Give this palette a name.'),
      v.check((value) => value.trim().length >= 2, 'Give this palette a name.'),
    ),
    type: 'text',
    props: { label: 'Brand or project', placeholder: 'Atelier Sol' },
  }),
  seed: paletteField({
    schema: v.pipe(
      v.string('Use a 3 or 6 digit hex colour, like #ff5a36.'),
      v.check(
        (value) => normaliseHex(value) !== null,
        'Use a 3 or 6 digit hex colour, like #ff5a36.',
      ),
    ),
    type: 'text',
    className: 'palette-seed-field',
    props: {
      color: true,
      label: 'Seed colour',
      description: 'Type three or six hex digits or use the colour picker.',
      placeholder: '#ff5a36',
    },
  }),
  harmony: paletteField({
    schema: v.picklist(harmonyChoices.values, 'Choose a harmony.'),
    type: 'radio',
    props: {
      label: 'Harmony',
      options: harmonyChoices.options,
    },
  }),
  mood: paletteField({
    schema: v.picklist(moodChoices.values, 'Choose a mood.'),
    type: 'select',
    props: {
      label: 'Mood',
      options: moodChoices.options,
    },
  }),
  anchor: paletteField({
    schema: v.boolean(),
    type: 'checkbox',
    props: { label: 'Anchor with a warm neutral' },
  }),
});

export const definition = paletteTie
  .schema(paletteSchema)
  .fields([
    { key: 'brand' },
    { key: 'seed' },
    { key: 'harmony' },
    {
      type: 'grid',
      props: { columns: 2 },
      fields: [{ key: 'mood' }, { key: 'anchor' }],
    },
  ])
  .states(({ value: { seed, harmony, mood, anchor }, computed }) => ({
    colors: {
      value: computed(() =>
        buildPalette(
          normaliseHex(seed() ?? '') ?? '#ff5a36',
          harmonyChoices.get(harmony() ?? 'analogous'),
          moodChoices.get(mood() ?? 'sunlit'),
          anchor() === true,
        ),
      ),
    },
  }))
  .defaults({ brand: '', seed: '#ff5a36', harmony: 'analogous', mood: 'sunlit', anchor: false })
  .build({
    lock: (value) => {
      const seed = normaliseHex(value.seed) ?? '#ff5a36';
      const harmony = harmonyChoices.get(value.harmony);
      const mood = moodChoices.get(value.mood);
      return {
        code: paletteCode(seed, harmony, mood),
        brand: value.brand.trim(),
        seed: seed.toUpperCase(),
        harmony: harmony.name,
        mood: mood.name,
        colors: value.colors,
      };
    },
  });

export default function Palette(): JSX.Element {
  const form = createTieForm(definition);

  const live = injectForm(form);
  const locked = () => live.actions.lock.result();

  const restart = (): void => {
    form.reset();
    flush();
    live.focus('brand');
  };

  return (
    <section data-showcase="palette" class="palette-stage" aria-labelledby="palette-title">
      <style>{styles}</style>
      <PaletteArt
        brand={live.value.brand()}
        locked={locked() !== undefined}
        palette={live.value.colors() ?? []}
      />
      <div class="palette-panel">
        <Show
          when={locked()}
          keyed
          fallback={
            <>
              <header class="palette-head">
                <span class="palette-kicker">PALETTE GENERATOR</span>
                <h2 id="palette-title">Compose a colour story.</h2>
                <p>
                  One seed, one harmony, five working swatches. Adjust anything and watch the study
                  move.
                </p>
              </header>
              <PaletteForm
                form={form}
                idPrefix="palette"
                action="lock"
                layoutStyle="none"
                class="palette-form"
              >
                <div class="palette-actions">
                  <button type="submit" class="palette-submit" disabled={live.actions.lock.pending}>
                    Lock palette
                  </button>
                  <button type="button" class="palette-clear" onClick={() => form.reset()}>
                    Start over
                  </button>
                </div>
              </PaletteForm>
            </>
          }
        >
          {(result) => <PaletteResult result={result} ref={focusReceipt(form)} onReset={restart} />}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};