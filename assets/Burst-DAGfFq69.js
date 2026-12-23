var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createSignal, flush, onCleanup, onSettled, Show, untrack } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { bindRulesJson } from '@tiekit/form/rules-json';
import * as z from 'zod';
import { BurstCabinet, BurstGauge } from './Burst/art';
import { LONGEST, PLAYERS, questionAt, scorecard, SECONDS, tally } from './Burst/logic';
import { BurstAttract, BurstPlay, BurstReview, type Verdict } from './Burst/parts';
import { BurstForm, tie } from './Burst/registry';
import { rulesJson } from './Burst/rules';
import { createSparks } from './Burst/sparks';
import styles from './Burst.css?inline';

type Phase = 'ready' | 'play' | 'review';

export const authored = tie
  .schema(
    z.object({
      player: z.string(),
      answer: z.string(),
      seed: z.number(),
      answers: z.array(z.object({ pick: z.string() })),
    }),
  )
  .modes({ phase: ['ready', 'play', 'review'] })
  .fields(() => [
    {
      key: 'player',
      type: 'fighter',
      props: { label: 'Player', options: PLAYERS.map(({ value, label }) => ({ value, label })) },
      disabledIn: ['play'],
    },
    {
      key: 'answer',
      type: 'buttons',
      props: { label: 'Answer' },
      disabledIn: ['ready', 'review'],
    },
    { key: 'seed', type: 'number', hidden: true },
    { key: 'answers', type: 'list', hidden: true, fields: [{ key: 'pick', type: 'text' }] },
  ])
  .defaults({ player: 'Spark', answer: '', seed: 7, answers: [] })
  .onEdit('answer', ({ to }, { value, set }) => {
    if (to === '' || value.answers().length >= LONGEST) return;
    set('answers', [...value.answers(), { pick: to }]);
    set('answer', '');
  })
  .states(({ value: { answers, seed }, computed }) => ({
    answer: {
      props: { options: computed(() => questionAt(seed(), answers().length).options) },
    },
    game: {
      value: computed(() =>
        tally(
          seed(),
          answers().map((row) => row.pick),
        ),
      ),
    },
  }))
  .actions({ finish: (round) => scorecard(round) })
  .build();

const definition = bindRulesJson(authored, JSON.parse(rulesJson), { partial: true });

export default function Burst(): JSX.Element {
  const [phase, setPhase] = createSignal<Phase>('ready');
  const [left, setLeft] = createSignal(1);
  const [best, setBest] = createSignal(0);
  const [verdict, setVerdict] = createSignal<Verdict>();
  const form = createTieForm(definition, { mode: () => ({ phase: phase() }) });
  const live = injectForm(form);
  const round = () => live.value.answers().length;
  const streak = (): number => live.value.game()?.streak ?? 0;
  const score = (): number => live.value.game()?.score ?? 0;
  const heat = (): number => (phase() === 'play' ? Math.min(4, Math.ceil(streak() / 2)) : 0);
  const seconds = (): number => Math.ceil(left() * SECONDS);

  let stage: HTMLDivElement | undefined;
  let canvas: HTMLCanvasElement | undefined;
  let sparks: ReturnType<typeof createSparks> | undefined;
  let end = 0;
  let timer: number | undefined;

  const calm = (): boolean =>
    typeof window.matchMedia !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finish = (): void => {
    window.clearInterval(timer);
    setLeft(0);
    setPhase('review');
    sparks?.burst(206, 111, 6);
    setBest((value) => Math.max(value, untrack(score)));
    flush();
    void form.submit('finish');
    stage?.querySelector<HTMLButtonElement>('.zap-start')?.focus({ preventScroll: true });
  };
  const start = (): void => {
    form.load({
      player: live.value.player(),
      answer: '',
      seed: 1 + Math.floor(Math.random() * 9000),
      answers: [],
    });
    setVerdict(undefined);
    setLeft(1);
    setPhase('play');
    end = Date.now() + SECONDS * 1000;
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      const next = Math.max(0, (end - Date.now()) / (SECONDS * 1000));
      setLeft(next);
      if (next === 0) finish();
    }, 100);
    flush();
    stage?.querySelector<HTMLButtonElement>('.zap-button')?.focus({ preventScroll: true });
  };

  createEffect(round, (count, before = 0) => {
    if (count <= before || count === 0) return;
    const asked = questionAt(untrack(live.value.seed), count - 1);
    const pick = untrack(live.value.answers)[count - 1]?.pick ?? '';
    const hit = pick === asked.right;
    const run = untrack(streak);
    setVerdict({ hit, pick, text: asked.text, right: asked.right, gain: 100 * Math.min(run, 8) });
    sparks?.charge(run);
    if (calm()) return;
    const button = stage?.querySelectorAll('.zap-button')[asked.options.indexOf(pick)];
    const from = button?.getBoundingClientRect();
    const field = canvas?.getBoundingClientRect();
    if (hit && from !== undefined && field !== undefined)
      sparks?.burst(
        ((from.x + from.width / 2 - field.x) / field.width) * 970,
        ((from.y + from.height * 0.2 - field.y) / field.height) * 690,
        run,
      );
    if (!hit) {
      stage?.querySelector('.zap-cabinet')?.animate?.(
        [0, -13, 11, -8, 6, -3, 0].map((x) => ({
          transform: \`translateX(\${x}px) rotate(\${x * 0.06}deg)\`,
        })),
        { duration: 420, easing: 'ease-out' },
      );
    }
    if (count >= LONGEST) finish();
  });
  createEffect(phase, (now) => {
    if (now !== 'play') sparks?.charge(0);
  });

  const onKey = (event: KeyboardEvent): void => {
    if (phase() !== 'play' || event.repeat || !/^[1-4]$/.test(event.key)) return;
    const button = stage?.querySelectorAll<HTMLButtonElement>('.zap-button')[Number(event.key) - 1];
    button?.focus({ preventScroll: true });
    button?.click();
  };
  onSettled(() => {
    window.addEventListener('keydown', onKey);
    if (canvas !== undefined && typeof IntersectionObserver !== 'undefined' && !calm()) {
      sparks = createSparks(canvas, { left: [75, 62], right: [895, 62] });
    }
  });
  onCleanup(() => {
    window.removeEventListener('keydown', onKey);
    window.clearInterval(timer);
    sparks?.stop();
  });

  return (
    <section class="zap" data-showcase="burst" aria-label="Mental maths arcade cabinet">
      <style>{styles}</style>
      <div
        class="zap-stage"
        data-heat={heat()}
        data-phase={phase()}
        style={{ '--left': String(left()) }}
        ref={(element) => (stage = element)}
      >
        <BurstCabinet>
          <div class="zap-screen">
            <Show when={phase() === 'ready'}>
              <BurstAttract best={best()} />
            </Show>
            <Show when={phase() === 'play'}>
              <BurstPlay
                question={questionAt(live.value.seed(), round())}
                round={round()}
                score={score()}
                streak={streak()}
                seconds={seconds()}
                verdict={verdict()}
              />
            </Show>
            <Show when={phase() === 'review' ? live.actions.finish.result() : undefined}>
              {(card) => <BurstReview card={card()} best={best()} />}
            </Show>
          </div>
          <BurstGauge streak={streak()} />
          <BurstForm form={form} idPrefix="burst" layoutStyle="none" class="zap-form" />
          <button type="button" class="zap-start" disabled={phase() === 'play'} onClick={start}>
            <span>{phase() === 'review' ? 'Again' : phase() === 'play' ? 'Go!' : 'Start'}</span>
          </button>
        </BurstCabinet>
        <canvas
          class="zap-sparks"
          width="970"
          height="690"
          aria-hidden="true"
          ref={(element) => (canvas = element)}
        />
      </div>
    </section>
  );
}
`;export{e as default};