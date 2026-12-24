var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createSignal, For, Show } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  injectForm,
} from '@tiekit/form-solid';
import {
  defineField,
  type FieldOf,
  type NodeOf,
  type WrapOf,
} from '@tiekit/form-solid/define-field';
import { otp, text } from '@tiekit/form/primitives';
import { LETTERS } from './doorman';
import { Leaf, type Mood } from './scene';

type Named = { readonly label?: string };

export const Line = defineField((_f: WrapOf<object>) => (
  <FieldWrapper class="sp-field">
    <FieldLabel class="sp-label" />
    <FieldControl />
    <FieldError class="sp-error" />
  </FieldWrapper>
));

export const Card = defineField((f: NodeOf<object>) => <div class="sp-card">{f.children}</div>);

export const Pen = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return <input {...api.inputProps()} class="sp-pen" autocomplete="off" spellcheck={false} />;
});

const PEOPLE = [1, 2, 3, 4] as const;

export const Hats = defineField((f: FieldOf<number, Named>) => (
  <div class="sp-hats" role="radiogroup" aria-labelledby={f.ids.label}>
    <For each={PEOPLE}>
      {(people, index) => (
        <label data-on={(f.value ?? 0) >= people ? '' : undefined}>
          <input
            {...f.control}
            id={index() === 0 ? f.control.id : \`\${f.control.id}-\${people}\`}
            type="radio"
            value={people}
            checked={f.value === people}
            aria-label={people === 1 ? 'Just me' : \`\${people} of us\`}
            onChange={() => {
              f.setValue(people);
              f.markTouched();
            }}
          />
          <svg viewBox="0 0 48 30" aria-hidden="true">
            <path d="M2 23C10 21 11 18 12 12C13 2 20 3 24 6C28 3 35 2 36 12C37 18 38 21 46 23C40 29 8 29 2 23Z" />
          </svg>
        </label>
      )}
    </For>
  </div>
));

export const Word = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(otp, f, () => ({
    length: LETTERS,
    messages: { label: (index, count) => \`Letter \${index + 1} of \${count}\` },
  }));
  const form = injectForm();
  const [near, setNear] = createSignal(false);
  createEffect(api.complete, (complete) => {
    if (complete) f.markTouched();
  });
  const mood = (): Mood => {
    if (f.state.validating) return 'reading';
    if (form.fieldState(f.path).issues.some((issue) => issue.code === 'could-not-verify'))
      return 'deaf';
    if (f.state.invalid) return 'cross';
    return api.complete() && f.state.valid ? 'glad' : 'waiting';
  };
  const says = (): string => {
    switch (mood()) {
      case 'reading':
        return 'He looks in the book.';
      case 'glad':
        return 'That is the word.';
      default:
        return api.code() === '' ? 'What is the word?' : 'Go on.';
    }
  };
  return (
    <Leaf mood={mood()} look={near() ? Math.min(api.focusIndex(), LETTERS - 1) - 2 : 0}>
      <span class="sp-hidden" id={f.ids.label}>
        {f.props.label}
      </span>
      <div
        {...api.groupProps()}
        class="sp-cells"
        onFocusIn={() => setNear(true)}
        onFocusOut={(event) => {
          setNear(event.currentTarget.contains(event.relatedTarget as Node | null));
          (api.groupProps()['onFocusOut'] as (event: FocusEvent) => void)(event);
        }}
      >
        <For each={Array.from({ length: LETTERS }, (_, index) => index)}>
          {(index) => (
            <input
              {...api.cellProps(index)}
              data-full={api.code()[index] === undefined ? undefined : ''}
            />
          )}
        </For>
      </div>
      <div class="sp-says">
        <Show
          when={f.state.invalid && !f.state.validating}
          fallback={<p role="status">{says()}</p>}
        >
          <FieldError class="sp-refusal" />
        </Show>
      </div>
    </Leaf>
  );
});
`;export{e as default};