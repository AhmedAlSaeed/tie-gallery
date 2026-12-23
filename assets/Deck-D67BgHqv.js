var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { persistDraft, readDraft } from '@tiekit/form/drafts';
import * as z from 'zod';
import { DeskArt, Star } from './Deck/art';
import { blankCard, KINDS, STARTERS } from './Deck/data';
import { DESK } from './Deck/desk';
import { choiceIssue, pointsOf, stepIssue } from './Deck/logic';
import { DeckPlay } from './Deck/play';
import { DeckForm, tie } from './Deck/registry';
import styles from './Deck.css?inline';

const definition = tie
  .schema(
    z.object({
      cards: z.array(
        z.object({
          kind: z.string(),
          prompt: z.string(),
          points: z.number(),
          choices: z.array(z.object({ text: z.string(), right: z.boolean() })),
          truth: z.boolean(),
          steps: z.array(z.object({ text: z.string() })),
        }),
      ),
    }),
  )
  .fields([
    {
      key: 'cards',
      type: 'list',
      props: { label: 'Cards' },
      fields: [
        {
          key: 'kind',
          type: 'tabs',
          props: { label: 'Kind of card', options: [...KINDS] },
        },
        {
          type: 'front',
          fields: [
            { key: 'points', type: 'stars', props: { label: 'Points', min: 1, max: 5, step: 1 } },
            {
              key: 'prompt',
              type: 'prompt',
              props: { label: 'Question', placeholder: 'Ask something worth knowing' },
            },
          ],
        },
        {
          type: 'back',
          fields: [
            {
              key: 'choices',
              type: 'list',
              view: 'choices',
              props: { label: 'Choices' },
              fields: [
                { key: 'right', type: 'right', props: { label: 'Right' } },
                { key: 'text', type: 'text', props: { label: 'Choice' } },
              ],
            },
            { key: 'truth', type: 'halves', props: { label: 'The statement is' } },
            {
              key: 'steps',
              type: 'list',
              view: 'steps',
              props: { label: 'Steps' },
              fields: [{ key: 'text', type: 'text', props: { label: 'Step' } }],
            },
          ],
        },
      ],
    },
  ])
  .defaults({ cards: STARTERS })
  .onEdit('cards[].choices[].right', ({ path }, { value, set }) => {
    const [, card, , choice] = path.split('.').map(Number);
    for (const index of value.cards()[card ?? 0]?.choices.keys() ?? [])
      set(\`cards.\${card ?? 0}.choices.\${index}.right\`, index === choice);
  })
  .states(({ value: { cards }, computed }) => ({
    'cards[].prompt': {
      check: (prompt) => (prompt.trim() === '' ? 'Write the question.' : undefined),
    },
    'cards[].choices': {
      inactive: computed(() => cards.row.kind() !== 'choice'),
      check: (rows) => choiceIssue(rows),
    },
    'cards[].truth': { inactive: computed(() => cards.row.kind() !== 'truth') },
    'cards[].steps': {
      inactive: computed(() => cards.row.kind() !== 'order'),
      check: (rows) => stepIssue(rows),
    },
  }))
  .actions({
    press: ({ cards }) => ({ cards: cards.map((card) => Object.assign(blankCard(), card)) }),
  })
  .build();

const DRAFT = { key: 'brain-press-2', namespace: 'tie-gallery' };

export default function Deck(): JSX.Element {
  const form = createTieForm(definition);
  const saved = readDraft(definition, DRAFT);
  if (saved !== undefined) form.load({ ...form.value, ...saved.value });
  persistDraft(form, definition, { ...DRAFT, clearOn: [] });
  const live = injectForm(form);
  const [current, setCurrent] = createSignal(0);
  const [flipped, setFlipped] = createSignal(false);
  const [playing, setPlaying] = createSignal(false);
  form.provide(
    DESK.is({
      current,
      flipped,
      show: (index) => {
        if (index !== current()) setFlipped(false);
        setCurrent(index);
      },
      flip: (side) => setFlipped((now) => side ?? !now),
    }),
  );
  const cards = () => live.value.cards();
  return (
    <section class="press" data-showcase="deck" aria-label="Quiz card desk">
      <style>{styles}</style>
      <div class="press-desk" data-playing={playing() ? 'true' : 'false'}>
        <DeskArt />
        <DeckForm
          form={form}
          idPrefix="deck"
          action="press"
          layoutStyle="none"
          class="press-form"
          inert={playing()}
          onSuccess={() => setPlaying(true)}
          onSubmitted={(result) => {
            if (result.ok) return;
            const [, card, field] = (result.issues[0]?.path ?? '').split('.');
            if (card === undefined) return;
            setCurrent(Number(card));
            setFlipped(field !== 'prompt');
          }}
        >
          <div class="press-note">
            <strong>{cards().length} cards</strong>
            <span>
              {pointsOf(cards())} <Star /> to win
            </span>
            <small>Saved on this device</small>
          </div>
          <button type="submit" class="press-start" disabled={live.actions.press.pending}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 3L21 12L6 21Z" fill="currentColor" />
            </svg>
            Try the deck
          </button>
        </DeckForm>
        <Show when={playing() ? live.actions.press.result() : undefined}>
          {(deck) => <DeckPlay cards={deck().cards} onClose={() => setPlaying(false)} />}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};