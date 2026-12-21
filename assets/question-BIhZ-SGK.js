var e=`/** @jsxImportSource @solidjs/web */
import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { inject } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { QuestionSpec } from './data';
import { EXAM } from './exam';
import { QuestionFeedback } from './parts';

type QuestionProps = { readonly label?: string };

export default defineField<number, QuestionProps, QuestionSpec>(
  (f: FieldOf<number, QuestionProps, QuestionSpec>): JSX.Element => {
    const verdicts = inject(EXAM, 'verdicts');
    const question = (): QuestionSpec => f.row.data;
    const error = (): string | undefined => f.messages[0];
    const verdict = () => verdicts()[question().id];
    const inputId = (): string => \`spl-\${question().id}\`;
    const hintId = (): string => \`\${f.ids.label}-hint\`;
    const describedBy = (): string =>
      [hintId(), ...(error() === undefined ? [] : [f.ids.error])].join(' ');

    return (
      <>
        <div class="spl-question-head">
          <span class="spl-question-no" aria-hidden="true">
            {question().number}
          </span>
          <div class="spl-question-copy">
            <label for={inputId()}>{question().title}</label>
            <p id={hintId()}>{question().prompt}</p>
            <small class="spl-rubric">{f.props.description}</small>
          </div>
        </div>
        <div class="spl-answer-row">
          <div class="spl-answer-field">
            <input
              {...f.control}
              id={inputId()}
              name={question().id}
              type="number"
              inputmode="decimal"
              step="any"
              min="0"
              placeholder="0.00"
              value={f.value ?? ''}
              aria-describedby={describedBy()}
              onInput={(event) => {
                const text = event.currentTarget.value;
                f.setValue(text === '' ? undefined : Number(text));
              }}
              onBlur={() => f.markTouched()}
            />
            <span class="spl-unit" aria-hidden="true">
              {question().unit}
            </span>
          </div>
          <span class="spl-tolerance">±{Math.round(question().tolerance * 100)}% tolerance</span>
        </div>
        <Show when={error()}>
          {(message) => (
            <p class="spl-error" id={f.ids.error} role="alert">
              {message()}
            </p>
          )}
        </Show>
        <Show when={verdict()}>{(result) => <QuestionFeedback verdict={result()} />}</Show>
      </>
    );
  },
);
`;export{e as default};