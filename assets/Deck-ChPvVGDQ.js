var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Deck/registry';
import styles from './Deck.css?inline';
import { withDraft } from '@tiekit/form-solid/drafts';
import { For } from 'solid-js';
import { validKey } from './Deck/key';
const definition = tie
  .fields([
    {
      key: 'cards',
      type: 'list',
      props: { label: 'Questions', rowText: 'prompt' },
      fields: [
        { key: 'prompt', type: 'text', props: { label: 'Question' } },
        {
          key: 'kind',
          type: 'radio',
          props: {
            label: 'Format',
            options: ['Multiple choice', 'True or false', 'Order these'].map((value) => ({
              value,
              label: value,
            })),
          },
        },
        { key: 'answers', type: 'text', props: { label: 'Answers · comma separated' } },
        {
          key: 'key',
          type: 'text',
          props: {
            label: 'Correct answer or ordered sequence',
            description: 'For ordered cards, match the sequence above.',
          },
        },
        { key: 'points', type: 'number', props: { label: 'Points', min: 1 } },
      ],
    },
  ])
  .defaults({
    cards: [
      {
        prompt: 'Which planet has rings?',
        kind: 'Multiple choice',
        answers: 'Mars, Saturn, Venus',
        key: 'Saturn',
        points: 3,
      },
    ],
  })
  .states(({ value: { cards } }) => ({
    'cards[].key': {
      check: (key) =>
        validKey(cards.row.kind() ?? '', cards.row.answers() ?? '', key ?? '')
          ? undefined
          : 'Match the key to the answer choices and format.',
    },
  }))
  .build();
export default function Deck() {
  const form = createTieForm(
    withDraft(definition, { key: 'brain-press', namespace: 'tie-gallery' }),
  );
  const live = injectForm(form);
  const v = live.value;

  return (
    <section class="gp-deck" aria-labelledby="deck-title">
      <style>{styles}</style>
      <header>
        <small>Write a quiz deck with a scoring key.</small>
        <h2 id="deck-title">Brain press</h2>
        <output>
          {v.cards()?.length} questions · {v.cards()?.reduce((sum, c) => sum + (c.points ?? 0), 0)}{' '}
          points
        </output>
        <ol aria-label="Question outline">
          <For each={v.cards()} fallback={<li>Add a question to begin.</li>}>
            {(card, index) => (
              <li>
                <span>
                  {index() + 1}. {card.prompt || 'Untitled question'}
                </span>
                <strong>{card.points ?? 0} pt</strong>
              </li>
            )}
          </For>
        </ol>
        <p>
          For binary cards enter True, False. For ordering cards write the full sequence in the key.
          Drafts stay on this device.
        </p>
      </header>
      <TieForm form={form} idPrefix="deck" />
    </section>
  );
}
`;export{e as default};