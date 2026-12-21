var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { choice, text } from '@tiekit/form/primitives';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { FIELD_TAGS } from './data';

export function FieldFrame(props: TieWrapperProps): JSX.Element {
  const description = (): string | undefined => {
    const value = props.f.props.description;
    return typeof value === 'string' && value !== '' ? value : undefined;
  };
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="reef-field"
      data-invalid={props.f.state.invalid ? 'true' : 'false'}
      data-filled={
        props.f.value === undefined || String(props.f.value).trim() === '' ? 'false' : 'true'
      }
    >
      <div class="reef-field-head">
        <FieldLabel class="reef-label" />
        <span class="reef-field-tag" aria-hidden="true">
          {FIELD_TAGS[props.f.path] ?? 'FIELD'}
        </span>
      </div>
      <Show when={description()}>
        {(hint) => (
          <p class="reef-hint" id={props.f.ids.description}>
            {hint()}
          </p>
        )}
      </Show>
      <FieldControl class="reef-control">{props.children}</FieldControl>
      <FieldError
        class="reef-fault"
        render={(view) => (
          <Show when={view.errors.length > 0}>
            <span class="reef-bubble">
              <span class="reef-bubble-shine" aria-hidden="true" />
              <span class="reef-bubble-text">{view.errors.join(' · ')}</span>
              <span class="reef-bubble-trail" aria-hidden="true">
                <i />
                <i />
              </span>
            </span>
          </Show>
        )}
      />
    </FieldWrapper>
  );
}

export const ReefText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} class="reef-input" autocomplete="off" spellcheck={false} />;
});

export const ReefTextarea = defineField((f: FieldOf<string, KitFieldProps<'textarea'>>) => {
  const field = createPrimitive(text, f, { multiline: true });
  return <textarea {...field.inputProps()} class="reef-textarea" />;
});

export const ReefSelect = defineField((f: FieldOf<string, KitFieldProps<'select'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <div class="reef-select-wrap">
      <select {...field.selectProps()} class="reef-select">
        <option {...field.placeholderProps()}>{f.props.placeholder ?? 'Select'}</option>
        <For each={field.options()} keyed={false}>
          {(option) => <option {...field.optionProps(option().value)}>{option().label}</option>}
        </For>
      </select>
      <span class="reef-select-arrow" aria-hidden="true">
        <svg viewBox="0 0 14 8">
          <path d="M1 1 L7 6.5 L13 1" />
        </svg>
      </span>
    </div>
  );
});

export const ReefRadio = defineField((f: FieldOf<string, KitFieldProps<'radio'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <div {...field.listProps()} onKeyDown={undefined} class="reef-options">
      <For each={f.props.options ?? []}>
        {(option, index) => (
          <label
            class={\`reef-option\${f.value === String(option.value) ? ' is-on' : ''}\${
              f.control.disabled === true || option.disabled === true ? ' is-disabled' : ''
            }\`}
          >
            <input
              {...field.itemProps(option.value)}
              type="radio"
              name={f.control.name}
              value={String(option.value)}
              checked={f.value === String(option.value)}
            />
            <span class="reef-option-ring" aria-hidden="true" />
            <span class="reef-option-copy">
              <span class="reef-option-label">{option.label}</span>
              <span class="reef-option-index">0{index() + 1} · habitat</span>
            </span>
          </label>
        )}
      </For>
    </div>
  );
});
`;export{e as default};