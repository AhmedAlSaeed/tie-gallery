var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Burst/registry';
import styles from './Burst.css?inline';
import { createSignal, onCleanup, For, Show } from 'solid-js';
import * as z from 'zod';
const rounds = [
  { q: '3 × 4', a: '12' },
  { q: '48 ÷ 8', a: '6' },
  { q: '2⁴', a: '16' },
  { q: '64 ÷ 8', a: '8' },
];
const players = ['Ace', 'Spark', 'Comet', 'Pebble'].map((value) => ({ value, label: value }));
type Phase = 'ready' | 'play' | 'review';
const definition = tie
  .schema(
    z.object({
      player: z.string(),
      answer: z.string(),
      answers: z.array(z.object({ pick: z.string() })),
      score: z.number(),
      streak: z.number(),
    }),
  )
  .modes({ phase: ['ready', 'play', 'review'] })
  .fields(() => [
    {
      key: 'player',
      type: 'combobox',
      props: { label: 'Player', options: players },
      disabledIn: ['play'],
    },
    {
      key: 'answer',
      type: 'radio',
      hiddenIn: ['ready', 'review'],
      props: {
        label: 'Pick a number',
        options: ['6', '8', '12', '16'].map((value) => ({ value, label: value })),
      },
    },
    { key: 'answers', type: 'list', hidden: true, fields: [{ key: 'pick', type: 'text' }] },
    { key: 'score', type: 'number', hidden: true },
    { key: 'streak', type: 'number', hidden: true },
  ])
  .defaults({ player: 'Ace', answer: '', answers: [], score: 0, streak: 0 })
  .field('player', {
    type: 'combobox',
    on: {
      search: (query, { setProp }) =>
        setProp(
          'options',
          players.filter((p) => p.value.toLowerCase().includes(query.toLowerCase())),
        ),
    },
  })
  .states(({ value: { answers }, computed }) => {
    const result = () => {
      let streak = 0,
        score = 0;
      answers()?.forEach((row, i) => {
        streak = row.pick === rounds[i]?.a ? streak + 1 : 0;
        score += streak * 100;
      });
      return { score, streak };
    };
    return {
      score: { value: computed(() => result().score) },
      streak: { value: computed(() => result().streak) },
    };
  })
  .build();
export default function Burst() {
  const [phase, setPhase] = createSignal<Phase>('ready');
  const [seconds, time] = createSignal(0);
  const form = createTieForm(definition, { mode: () => ({ phase: phase() }) });
  const v = injectForm(form).value;
  const index = () => v.answers()?.length ?? 0;
  let end = 0;
  let timer: number | undefined;
  const stop = () => window.clearInterval(timer);
  onCleanup(stop);
  function finish() {
    stop();
    setPhase('review');
  }
  function play() {
    if (phase() !== 'play') {
      form.reset({ player: v.player() ?? 'Ace', answer: '', answers: [] });
      setPhase('play');
      time(15);
      end = Date.now() + 15000;
      timer = window.setInterval(() => {
        const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        time(left);
        if (!left) finish();
      }, 200);
      return;
    }
    if (Date.now() >= end) {
      time(0);
      finish();
      return;
    }
    const pick = v.answer();
    if (!pick) return;
    const last = index() + 1 === rounds.length;
    form.list('answers').append({ pick });
    form.set('answer', '');
    if (last) finish();
  }
  return (
    <section class="gp-burst" aria-labelledby="burst-title">
      <style>{styles}</style>
      <header>
        <small>Beat the clock with a mental maths streak.</small>
        <h2 id="burst-title">Zap dash</h2>
        <strong>
          {v.player()} · {seconds()} s
        </strong>
        <Show when={phase() === 'play'}>
          <progress aria-label="Seconds remaining" value={seconds()} max="15" />
          <span>
            Question {index() + 1} of {rounds.length}
          </span>
        </Show>
        <h2 aria-live="polite">
          {phase() === 'review'
            ? seconds() === 0
              ? 'Time up!'
              : 'Finish!'
            : phase() === 'ready'
              ? '15 seconds'
              : rounds[index()]?.q}
        </h2>
        <output>
          {phase() === 'review' ? 'Final score · ' : ''}
          {v.score()} pts · streak ×{v.streak()}
        </output>
        <Show when={phase() === 'review'}>
          <For each={rounds}>
            {(round, i) => (
              <p>
                {round.q} = {round.a} · You chose {v.answers()?.[i()]?.pick ?? '—'}
              </p>
            )}
          </For>
        </Show>
        <button type="button" disabled={phase() === 'play' && !v.answer()} onClick={play}>
          {phase() === 'play' ? 'Lock answer' : phase() === 'review' ? 'Play again' : 'Start round'}
        </button>
      </header>
      <TieForm form={form} idPrefix="burst" />
    </section>
  );
}
`;export{e as default};