var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, createSignal, For, onCleanup, onSettled } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm, Provide } from '@tiekit/form-solid';
import styles from './Mascot.css?inline';
import { Creature } from './Mascot/creature';
import { furs, pip, starters } from './Mascot/data';
import { coatOptions, plateOf, pressCard } from './Mascot/logic';
import { restOffscreen } from './Mascot/motion';
import { SpiritForm, tie } from './Mascot/registry';
import { Glade } from './Mascot/scene';
import { schema, type Look } from './Mascot/schema';
import { SPIRIT } from './Mascot/token';

const definition = tie
  .schema(schema)
  .modes({ skill: ['casual', 'pro'] })
  .fields(() => [
    {
      key: 'keepsake',
      type: 'pick',
      props: { label: 'Keepsake', shelf: 'keepsake', frameClassName: 'pk-keepsake' },
    },
    {
      key: 'eyes',
      type: 'pick',
      props: { label: 'Eyes', shelf: 'eyes', frameClassName: 'pk-eyes' },
    },
    {
      type: 'card',
      fields: [
        {
          key: 'stretch',
          type: 'spirit',
          props: { label: 'Stretch', frameClassName: 'pk-stretch' },
        },
        {
          key: 'name',
          type: 'title',
          props: { label: 'Spirit name', placeholder: 'Name me', frameClassName: 'pk-name' },
        },
        {
          type: 'dials',
          fields: [
            { key: 'gaze', type: 'shell', props: { label: 'Eye size' }, hiddenIn: ['casual'] },
            { key: 'lean', type: 'shell', props: { label: 'Lean' }, hiddenIn: ['casual'] },
            { key: 'blush', type: 'shell', props: { label: 'Blush' }, hiddenIn: ['casual'] },
          ],
        },
      ],
    },
    {
      key: 'ears',
      type: 'pick',
      props: { label: 'Ears', shelf: 'ears', frameClassName: 'pk-ears' },
    },
    {
      key: 'mood',
      type: 'pick',
      props: { label: 'Mood', shelf: 'mood', frameClassName: 'pk-mood' },
    },
    {
      key: 'coat',
      type: 'coat',
      props: { label: 'Coat', options: coatOptions, frameClassName: 'pk-coat' },
    },
  ])
  .defaults(pip)
  .field('coat', { on: { search: 'searchCoats' } })
  .actions({ press: (value) => pressCard(value) })
  .build();

export default function Mascot(): JSX.Element {
  const [pro, setPro] = createSignal(false);
  const [deck, setDeck] = createSignal<readonly Look[]>(starters);
  const [pressed, setPressed] = createSignal(0);
  const [news, setNews] = createSignal('');
  const [seen, setSeen] = createSignal(true);
  const form = createTieForm(definition, {
    mode: (): { skill: 'pro' | 'casual' } => ({ skill: pro() ? 'pro' : 'casual' }),
  });
  const { value } = injectForm(form);
  const look = createMemo<Look>(() => ({
    name: value.name(),
    stretch: value.stretch(),
    gaze: value.gaze(),
    lean: value.lean(),
    blush: value.blush(),
    keepsake: value.keepsake(),
    eyes: value.eyes(),
    ears: value.ears(),
    mood: value.mood(),
    coat: value.coat(),
  }));
  onCleanup(
    form.actions.press.listen((outcome) => {
      if (!outcome.ok) return;
      const { rarity, number, epithet, quote, ...kept } = outcome.result;
      setDeck((cards) => [kept, ...cards.filter((card) => card.name !== kept.name)].slice(0, 4));
      setPressed((count) => count + 1);
      setNews(
        \`\${kept.name} joined your deck. \${rarity} card number \${number}, \${epithet}. \${quote}\`,
      );
    }),
  );
  let root: HTMLElement | undefined;
  onSettled(() => (root === undefined ? undefined : restOffscreen(root)));

  return (
    <section
      class="pk-stage"
      aria-label="Pebblekin spirit workshop"
      data-pro={pro() ? '' : undefined}
      ref={(element) => {
        root = element;
      }}
    >
      <style>{styles}</style>
      <Glade />
      <div class="pk-follow" data-shown={seen() ? undefined : ''} aria-hidden="true">
        <div style={{ '--dawn': furs[look().coat].dawn, '--dusk': furs[look().coat].dusk }}>
          <svg viewBox="20 40 280 310">
            <Creature look={look()} uid="pk-follow" plain />
          </svg>
          <span>{look().name}</span>
        </div>
      </div>
      <Provide
        value={SPIRIT.is({
          look: look(),
          plate: plateOf(look()),
          pro: pro(),
          pressed: pressed(),
          seen: setSeen,
        })}
      >
        <SpiritForm form={form} idPrefix="mascot" action="press" layoutStyle="none" class="pk-form">
          <div class="pk-shelf">
            <div class="pk-deck" role="group" aria-label="Your deck">
              <For each={deck()}>
                {(card) => (
                  <button
                    type="button"
                    class="pk-mini"
                    aria-label={\`Load \${card.name}\`}
                    style={{ '--dawn': furs[card.coat].dawn, '--dusk': furs[card.coat].dusk }}
                    onClick={() => form.load(card)}
                  >
                    <svg viewBox="20 60 280 290" aria-hidden="true">
                      <Creature look={card} uid={\`pk-mini-\${card.name}\`} plain />
                    </svg>
                    <span>{card.name}</span>
                  </button>
                )}
              </For>
            </div>
            <div class="pk-actions">
              <button type="submit" class="pk-press">
                Press card
              </button>
              <button
                type="button"
                class="pk-pro"
                aria-pressed={pro() ? 'true' : 'false'}
                onClick={() => setPro(!pro())}
              >
                Pro dials
              </button>
            </div>
          </div>
        </SpiritForm>
      </Provide>
      <p class="pk-sr" role="status">
        {news()}
      </p>
    </section>
  );
}
`;export{e as default};