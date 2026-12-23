var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createMemo, createSignal, onCleanup, onSettled } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm, Provide } from '@tiekit/form-solid';
import * as z from 'zod';
import styles from './Blend.css?inline';
import type { Pour } from './Blend/data';
import { Glasses } from './Blend/glasses';
import { drinkOf, roomCheck, serveBlend } from './Blend/logic';
import { BlendForm, tie } from './Blend/registry';
import { createMixer, type Phase } from './Blend/sim';
import { BAR } from './Blend/token';

const amount = z.number().min(0).max(400);

const definition = tie
  .schema(
    z.object({
      name: z
        .string('Give the blend a name.')
        .refine((value) => value.trim().length >= 2, 'Give the blend a name.')
        .max(14, 'Keep the name to 14 letters.'),
      oat: amount,
      kiwi: amount,
      mango: amount,
      berry: amount,
    }),
  )
  .fields([
    {
      key: 'name',
      type: 'poster',
      props: { label: 'Blend name', placeholder: 'Name it', frameClassName: 'pp-name' },
    },
    {
      type: 'blender',
      fields: [
        {
          key: 'oat',
          type: 'pulp',
          props: { label: 'Oat milk', fruit: 'oat', frameClassName: 'pp-oat' },
        },
        { key: 'kiwi', type: 'pulp', props: { label: 'Kiwi', fruit: 'kiwi' } },
        { key: 'mango', type: 'pulp', props: { label: 'Mango', fruit: 'mango' } },
        { key: 'berry', type: 'pulp', props: { label: 'Berry', fruit: 'berry' } },
      ],
    },
  ])
  .defaults({ name: 'Morning sun', oat: 170, kiwi: 50, mango: 160, berry: 220 })
  .states(({ value: { oat, kiwi, mango, berry }, computed }) => ({
    oat: { check: (milk) => roomCheck(milk, kiwi() + mango() + berry()) },
    drink: {
      value: computed(() => drinkOf({ oat: oat(), kiwi: kiwi(), mango: mango(), berry: berry() })),
    },
  }))
  .actions({ blend: (value) => serveBlend(value) })
  .build();

export default function Blend(): JSX.Element {
  const form = createTieForm(definition);
  const { value } = injectForm(form);
  const [phase, setPhase] = createSignal<Phase>('layers');
  const [news, setNews] = createSignal('');
  const mixer = createMixer(setPhase);
  const pour = createMemo<Pour>(() => ({
    oat: value.oat(),
    kiwi: value.kiwi(),
    mango: value.mango(),
    berry: value.berry(),
  }));
  const drink = createMemo(() => drinkOf(pour()));
  const busy = () => phase() === 'spinning' || phase() === 'pouring';
  onCleanup(
    form.actions.blend.listen((outcome) => {
      if (!outcome.ok) return;
      const { name, glasses, total, kcal } = outcome.result;
      setNews(
        \`\${name}: \${total} ml poured into \${glasses} \${glasses === 1 ? 'glass' : 'glasses'}, \${kcal} kcal.\`,
      );
      mixer.blend();
    }),
  );
  let root: HTMLElement | undefined;
  onSettled(() => {
    if (root === undefined) return;
    let shown = true;
    const settle = (): void => {
      const resting = document.hidden || !shown;
      mixer.rest(resting);
      if (root !== undefined) root.dataset['resting'] = String(resting);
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
      mixer.stop();
    };
  });
  createEffect(pour, (next) => {
    setNews('');
    mixer.fill(next);
  });

  return (
    <section
      class="pp-stage"
      aria-label="Smoothie poster"
      data-phase={phase()}
      style={{ '--mix': drink().mix }}
      ref={(element) => {
        root = element;
      }}
    >
      <style>{styles}</style>
      <div class="pp-rays" aria-hidden="true" />
      <div class="pp-disc" aria-hidden="true" />
      <div class="pp-counter" aria-hidden="true" />
      <Provide
        value={BAR.is({ pour: pour(), drink: drink(), name: value.name(), busy: busy(), mixer })}
      >
        <BlendForm form={form} idPrefix="blend" action="blend" layoutStyle="none" class="pp-form">
          <button type="submit" class="pp-blend" disabled={busy()}>
            {phase() === 'poured' ? 'Again' : 'Blend'}
          </button>
          <div class="pp-burst">
            <svg viewBox="-100 -100 200 200" aria-hidden="true">
              <path d="M0 -98L15 -78L38 -90L45 -67L70 -69L69 -45L91 -37L79 -16L98 0L79 16L91 37L69 45L70 69L45 67L38 90L15 78L0 98L-15 78L-38 90L-45 67L-70 69L-69 45L-91 37L-79 16L-98 0L-79 -16L-91 -37L-69 -45L-70 -69L-45 -67L-38 -90L-15 -78Z" />
            </svg>
            <p>
              <b>{drink().total}</b> ml
              <span>
                {drink().glasses} {drink().glasses === 1 ? 'glass' : 'glasses'}
              </span>
              <span>{drink().kcal} kcal</span>
            </p>
          </div>
          <Glasses drink={drink()} name={value.name()} mixer={mixer} />
        </BlendForm>
      </Provide>
      <p class="pp-sr" role="status">
        {news()}
      </p>
    </section>
  );
}
`;export{e as default};