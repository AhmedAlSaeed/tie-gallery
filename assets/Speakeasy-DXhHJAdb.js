var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, For, onSettled, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as z from 'zod';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import styles from './Speakeasy.css?inline';
import { askChairs, askWord, fallNight, LETTERS, onTrain, wordOf } from './Speakeasy/doorman';
import { SpeakeasyForm, tie } from './Speakeasy/registry';
import { Leaf, Line, Party, Sign } from './Speakeasy/scene';

const door = tie
  .fields([
    {
      key: 'word',
      type: 'word',
      wrap: 'none',
      schema: z.string().length(LETTERS, 'The word has five letters.'),
      props: { label: 'Tonight’s word' },
    },
    {
      type: 'card',
      fields: [
        { key: 'name', type: 'text', required: true, props: { label: 'Who is asking' } },
        {
          key: 'party',
          type: 'hats',
          schema: z.number().int().min(1).max(4),
          props: { label: 'How many of you' },
          defaultValue: 2,
        },
      ],
    },
  ])
  .states(({ value }) => ({
    word: { check: async (word, { signal }) => askWord(word, signal), debounce: 250 },
    party: {
      check: async (party, { signal }) => askChairs(party, value.word(), signal),
      debounce: 250,
    },
  }))
  .actions({ enter: (value) => value })
  .build();

export default function Speakeasy(): JSX.Element {
  const form = createTieForm(door);
  const live = injectForm(form);
  const [night, setNight] = createSignal(0);
  const [train, setTrain] = createSignal(false);
  const inside = () => live.actions.enter.result();
  onSettled(() => {
    fallNight(0);
    return onTrain(setTrain);
  });
  const again = (): void => {
    const next = night() + 1;
    fallNight(next);
    setNight(next);
    restartForm(form);
  };

  return (
    <section
      class="sp-stage"
      aria-label="A steel door in an alley, at night"
      data-train={train() ? '' : undefined}
      data-inside={inside() === undefined ? undefined : ''}
    >
      <style>{styles}</style>
      <Line />
      <Party count={inside() === undefined ? (live.value.party() ?? 1) : 0} />
      <Sign word={wordOf(night())} />
      <div class="sp-street" aria-hidden="true" />
      <Show
        when={inside()}
        fallback={
          <SpeakeasyForm
            form={form}
            idPrefix="speakeasy"
            action="enter"
            layoutStyle="none"
            class="sp-form"
          >
            <div class="sp-foot">
              <p>The word changes every night. The neon across the street still knows it.</p>
              <button
                type="submit"
                class="sp-go"
                aria-disabled={live.actions.enter.pending ? 'true' : undefined}
              >
                {live.actions.enter.pending ? 'He is looking…' : 'Knock'}
              </button>
            </div>
          </SpeakeasyForm>
        }
      >
        {(guest) => (
          <>
            <Leaf mood="glad" open>
              <div class="sp-cells" aria-hidden="true">
                <For each={[...guest().word.toUpperCase()]}>
                  {(letter) => <span>{letter}</span>}
                </For>
              </div>
            </Leaf>
            <div class="sp-ticket" ref={focusReceipt(form)}>
              <p class="sp-welcome">Evening, {guest().name}.</p>
              <p>
                {guest().party === 1 ? 'One chair' : \`\${guest().party} chairs\`} by the band. Mind
                the step.
              </p>
              <button type="button" class="sp-go" onClick={again}>
                Come back tomorrow
              </button>
            </div>
          </>
        )}
      </Show>
    </section>
  );
}
`;export{e as default};