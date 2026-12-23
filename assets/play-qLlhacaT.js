var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, flush, For, onSettled, Show, untrack } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import * as z from 'zod';
import { Motif, Star } from './art';
import { blankCard, type Card } from './data';
import { answerOf, gradeOf, isRight, pointsOf, shuffled } from './logic';
import { DeckForm, tie } from './registry';

const trialOf = (cards: readonly Card[]) => {
  const at = (index: number): Card => cards[index] ?? blankCard();
  return tie
    .schema(
      z.object({
        turn: z.number(),
        checked: z.boolean(),
        reply: z.array(z.string()).min(1, 'Pick an answer first.'),
      }),
    )
    .fields([
      { key: 'turn', type: 'number', hidden: true },
      { key: 'checked', type: 'right', hidden: true },
      { key: 'reply', type: 'reply', props: { label: 'Your answer' } },
    ])
    .defaults({
      turn: 0,
      checked: false,
      reply: at(0).kind === 'order' ? [...shuffled(at(0))] : [],
    })
    .states(({ value: { turn, checked }, computed }) => ({
      reply: {
        props: {
          kind: computed(() => at(turn()).kind),
          offers: computed(() => shuffled(at(turn()))),
          answer: computed(() => (checked() ? answerOf(at(turn())) : [])),
        },
      },
    }))
    .actions({
      mark: ({ turn, reply }) => ({
        right: isRight(at(turn), reply),
        gained: isRight(at(turn), reply) ? at(turn).points : 0,
      }),
    })
    .build();
};

export function DeckPlay(props: {
  readonly cards: readonly Card[];
  readonly onClose: () => void;
}): JSX.Element {
  const cards = untrack(() => props.cards);
  const form = createTieForm(trialOf(cards));
  const live = injectForm(form);
  const [gains, setGains] = createSignal<readonly number[]>([]);
  const score = (): number => gains().reduce((sum, gained) => sum + gained, 0);
  const [done, setDone] = createSignal(false);
  let sheet: HTMLDivElement | undefined;
  const turn = (): number => live.value.turn();
  const card = (): Card => cards[turn()] ?? blankCard();
  const checked = (): boolean => live.value.checked();
  const result = () => (checked() ? live.actions.mark.result() : undefined);
  const total = pointsOf(cards);
  const focus = (selector: string): void => {
    flush();
    sheet?.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
  };
  onSettled(() => sheet?.focus({ preventScroll: true }));
  const next = (): void => {
    const to = turn() + 1;
    const coming = cards[to];
    if (coming === undefined) {
      setDone(true);
      focus('.press-close');
      return;
    }
    form.load({
      turn: to,
      checked: false,
      reply: coming.kind === 'order' ? [...shuffled(coming)] : [],
    });
    focus('.press-offer, .press-grip');
  };
  return (
    <div
      class="press-play"
      role="dialog"
      aria-label="Try the deck"
      tabindex="-1"
      ref={(element) => (sheet = element)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') props.onClose();
      }}
    >
      <Show
        when={!done()}
        fallback={
          <div class="press-result" role="status">
            <p class="press-score" aria-label={\`\${score()} of \${total} points\`}>
              <svg viewBox="0 0 200 170" aria-hidden="true">
                <path
                  pathLength="1"
                  d="M150 26C96 -2 22 24 14 82C8 140 74 166 128 154C184 142 204 88 176 48C158 24 112 14 76 24"
                />
              </svg>
              <b aria-hidden="true">{score()}</b>
              <span aria-hidden="true">out of {total}</span>
            </p>
            <h3>{gradeOf(score() / Math.max(1, total))}</h3>
            <ol>
              <For each={cards}>
                {(entry, index) => {
                  const gained = gains()[index()] ?? 0;
                  return (
                    <li
                      data-right={gained > 0 ? 'true' : 'false'}
                      style={{ '--at': String(index()) }}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={gained > 0 ? 'M3 13L10 20L22 3' : 'M4 4L20 20M20 4L4 20'} />
                      </svg>
                      <span>{entry.prompt}</span>
                      <b>
                        {gained} of {entry.points}
                      </b>
                    </li>
                  );
                }}
              </For>
            </ol>
            <button type="button" class="press-close press-ink" onClick={() => props.onClose()}>
              Back to the desk
            </button>
          </div>
        }
      >
        <div class="press-play-card" data-kind={card().kind}>
          <Motif kind={card().kind} />
          <p class="press-play-top">
            <span>
              Card {turn() + 1} of {cards.length}
            </span>
            <span>
              {score()} <Star />
            </span>
          </p>
          <h3>{card().prompt}</h3>
          <DeckForm
            form={form}
            idPrefix="deck-play"
            action="mark"
            layoutStyle="none"
            class="press-play-form"
            onSuccess={(outcome) => {
              setGains((list) => [...list, outcome.gained]);
              form.set('checked', true);
              focus('.press-next');
            }}
          >
            <div class="press-play-foot">
              <Show
                when={result()}
                fallback={
                  <button type="submit" class="press-ink">
                    Check
                  </button>
                }
              >
                {(mark) => (
                  <>
                    <strong role="status" data-right={mark().right ? 'true' : 'false'}>
                      {mark().right ? \`Right! +\${mark().gained}\` : 'Not quite'}
                    </strong>
                    <button type="button" class="press-ink press-next" onClick={next}>
                      {turn() + 1 < cards.length ? 'Next card' : 'See the grade'}
                    </button>
                  </>
                )}
              </Show>
            </div>
          </DeckForm>
        </div>
        <button type="button" class="press-leave" onClick={() => props.onClose()}>
          Stop playing
        </button>
      </Show>
    </div>
  );
}
`;export{e as default};