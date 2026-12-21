var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { FuelArt, StyleArt } from './art';
import {
  NOTE_LIMIT,
  type ChoiceQuestionSpec,
  type NoteQuestionSpec,
  type SurveyQuestionSpec,
} from './data';

type QuestionProps = { readonly label?: string };

const choiceClass = (variant: 'fuel' | 'style', tone: string, active: boolean): string => {
  const base = variant === 'fuel' ? 'srv-fuel' : 'srv-style';
  return \`\${base} \${base}--\${tone}\${active ? ' is-active' : ''}\`;
};

export default defineField<string, QuestionProps, SurveyQuestionSpec>(
  (f: FieldOf<string, QuestionProps, SurveyQuestionSpec>): JSX.Element => {
    const choice = (): ChoiceQuestionSpec | undefined => {
      const current = f.row.data;
      return current.kind === 'choice' ? current : undefined;
    };
    const note = (): NoteQuestionSpec | undefined => {
      const current = f.row.data;
      return current.kind === 'note' ? current : undefined;
    };
    const attrs = () => f.control;
    const error = (): string | undefined => f.messages[0];

    return (
      <Show
        when={choice()}
        fallback={
          <Show when={note()}>
            {(spec) => (
              <div class="srv-question">
                <label class="srv-note-label" for={f.control.id} id={f.ids.label}>
                  <span class="srv-num">{spec().number}</span>
                  {spec().legend} <span class="srv-optional">optional</span>
                </label>
                <textarea
                  {...attrs()}
                  rows="2"
                  maxlength={NOTE_LIMIT}
                  placeholder={spec().placeholder}
                  value={f.value ?? ''}
                  onInput={(event) => f.setValue(event.currentTarget.value)}
                  onBlur={() => f.markTouched()}
                />
                <Show when={error()}>
                  {(message) => (
                    <p class="srv-error" id={f.ids.error} role="alert">
                      {message()}
                    </p>
                  )}
                </Show>
              </div>
            )}
          </Show>
        }
      >
        {(spec) => (
          <fieldset
            class="srv-question"
            id={attrs().id}
            aria-describedby={attrs()['aria-describedby']}
            onFocusOut={(event) => {
              const next = event.relatedTarget;
              if (!(next instanceof Node) || !event.currentTarget.contains(next)) f.markTouched();
            }}
          >
            <legend>
              <span class="srv-num">{spec().number}</span>
              {spec().legend}
            </legend>
            <div class={spec().variant === 'fuel' ? 'srv-fuels' : 'srv-styles'}>
              <For each={spec().options}>
                {(item, index) => (
                  <label class={choiceClass(spec().variant, item.tone, f.value === item.id)}>
                    <input
                      id={\`\${attrs().id}-\${index()}\`}
                      type="radio"
                      name={\`srv-\${spec().id}\`}
                      value={item.id}
                      checked={f.value === item.id}
                      onChange={() => f.setValue(item.id)}
                      aria-invalid={attrs()['aria-invalid']}
                      aria-describedby={attrs()['aria-describedby']}
                    />
                    <Show when={spec().variant === 'fuel'} fallback={<StyleArt kind={item.id} />}>
                      <FuelArt kind={item.id} />
                    </Show>
                    <Show
                      when={spec().variant === 'fuel'}
                      fallback={
                        <span>
                          <strong>{item.label}</strong>
                          <small>{item.sub}</small>
                        </span>
                      }
                    >
                      <span class="srv-fuel-copy">
                        <strong>{item.label}</strong>
                        <small>{item.sub}</small>
                      </span>
                      <span class="srv-tick" aria-hidden="true" />
                    </Show>
                  </label>
                )}
              </For>
            </div>
            <Show when={error()}>
              {(message) => (
                <p class="srv-error" id={f.ids.error} role="alert">
                  {message()}
                </p>
              )}
            </Show>
          </fieldset>
        )}
      </Show>
    );
  },
);
`;export{e as default};