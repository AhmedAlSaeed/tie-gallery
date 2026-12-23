var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createMemo, createSignal, onCleanup, onSettled, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, injectForm, Provide } from '@tiekit/form-solid';
import styles from './Kite.css?inline';
import { Coast } from './Kite/coast';
import { flightOf, stitchLoop, tailCheck } from './Kite/logic';
import { KiteForm, tie } from './Kite/registry';
import { schema, type Plan } from './Kite/schema';
import { createSky } from './Kite/sim';
import { AIR } from './Kite/token';

const definition = tie
  .schema(schema)
  .fields([
    {
      type: 'sky',
      fields: [
        { key: 'span', type: 'wings', props: { label: 'Wingspan', step: 2 } },
        { key: 'tail', type: 'ribbon', props: { label: 'Ribbon length', step: 0.5 } },
      ],
    },
    { key: 'wind', type: 'sock', props: { label: 'Wind' } },
    { key: 'cloth', type: 'line', props: { label: 'Sailcloth', frameClassName: 'ks-washline' } },
  ])
  .defaults({ span: 100, tail: 6, cloth: 'Regatta', wind: 4 })
  .states(({ value: { span, tail, wind }, computed }) => ({
    tail: { check: (length) => tailCheck(length, span()) },
    flight: {
      value: computed(() => flightOf({ span: span(), tail: tail(), wind: wind() })),
    },
  }))
  .actions({ stitch: (value) => stitchLoop(value) })
  .build();

export default function Kite(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const { value } = live;
  const sky = createSky();
  const [flown, setFlown] = createSignal<InferActionResult<typeof definition, 'stitch'>>();
  const plan = createMemo<Plan>(() => ({
    span: value.span(),
    tail: value.tail(),
    cloth: value.cloth(),
    wind: value.wind(),
  }));
  const flight = createMemo(() => flightOf(plan()));
  createEffect(
    () => ({ plan: plan(), steady: flight().steady }),
    (next) => {
      sky.plan(next.plan, next.steady);
    },
  );
  createEffect(plan, () => setFlown(undefined), { defer: true });
  onCleanup(
    form.actions.stitch.listen((outcome) => {
      if (!outcome.ok) return;
      setFlown(outcome.result);
      sky.loop();
    }),
  );
  let root: HTMLElement | undefined;
  onSettled(() => {
    if (root === undefined) return;
    let shown = true;
    const settle = (): void => {
      const resting = document.hidden || !shown;
      sky.rest(resting);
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
      sky.stop();
    };
  });

  return (
    <section
      class="ks-stage"
      aria-label="Kite bench on a windy beach"
      style={{ '--wind': plan().wind }}
      ref={(element) => {
        root = element;
      }}
    >
      <style>{styles}</style>
      <Coast sky={sky} />
      <Provide value={AIR.is({ plan: plan(), flight: flight(), sky })}>
        <KiteForm form={form} idPrefix="kite" action="stitch" layoutStyle="none" class="ks-form">
          <div class="ks-note">
            <p class="ks-mood" role="status">
              {flight().mood}
            </p>
            <p class="ks-spec">
              <Show
                when={flown()}
                fallback={
                  <>
                    {plan().span} cm wings, {plan().tail} m ribbon, {plan().cloth.toLowerCase()}{' '}
                    cloth
                  </>
                }
              >
                {(trip) => (
                  <>
                    Stitched two loops with {trip().thread} m of thread. Sail {trip().area} m², pull{' '}
                    {trip().pull} kg.
                  </>
                )}
              </Show>
            </p>
            <button type="submit" class="ks-go">
              Stitch a loop
            </button>
          </div>
        </KiteForm>
      </Provide>
    </section>
  );
}
`;export{e as default};