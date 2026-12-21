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
import { choice, number, text } from '@tiekit/form/primitives';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { FIELD_INDEX } from './data';

export function FieldFrame(props: TieWrapperProps): JSX.Element {
  const label = (): string =>
    typeof props.f.props.label === 'string' ? props.f.props.label : props.f.path;
  const description = (): string | undefined =>
    typeof props.f.props.description === 'string' && props.f.props.description !== ''
      ? props.f.props.description
      : undefined;
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="bp-frame"
      data-path={props.f.path}
      data-invalid={props.f.state.invalid ? 'true' : 'false'}
    >
      <div class="bp-frame-head">
        <span class="bp-frame-index" aria-hidden="true">
          {FIELD_INDEX[props.f.path] ?? '•'}
        </span>
        <FieldLabel class="bp-label">{label()}</FieldLabel>
        <span class="bp-frame-tick" aria-hidden="true" />
      </div>
      <Show when={description()}>
        {(detail) => (
          <p class="bp-desc" id={props.f.ids.description}>
            {detail()}
          </p>
        )}
      </Show>
      <FieldControl class="bp-control">{props.children}</FieldControl>
      <FieldError
        class="bp-error"
        render={(view) => (
          <Show when={view.errors[0]}>
            {(message) => (
              <p class="bp-measure-error">
                <span class="bp-measure-tag" aria-hidden="true">
                  MEASURE
                </span>
                <span>{message()}</span>
              </p>
            )}
          </Show>
        )}
      />
    </FieldWrapper>
  );
}

export const BlueprintText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} class="bp-input" />;
});
export const BlueprintSelect = defineField((f: FieldOf<string, KitFieldProps<'select'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <div class="bp-select-wrap">
      <select {...field.selectProps()} class="bp-input bp-select">
        <option {...field.placeholderProps()}>{f.props.placeholder}</option>
        <For each={field.options()} keyed={false}>
          {(option) => <option {...field.optionProps(option().value)}>{option().label}</option>}
        </For>
      </select>
      <span class="bp-select-caret" aria-hidden="true">
        ⌄
      </span>
    </div>
  );
});
export const BlueprintTextarea = defineField((f: FieldOf<string, KitFieldProps<'textarea'>>) => {
  const field = createPrimitive(text, f, { multiline: true });
  return <textarea {...field.inputProps()} class="bp-input bp-textarea" rows={f.props.rows} />;
});
export const BlueprintNumber = defineField((f: FieldOf<number, KitFieldProps<'number'>>) => {
  const field = createPrimitive(number, f);
  return (
    <div class="bp-measure-wrap">
      <input
        {...field.inputProps()}
        class="bp-input bp-input-number"
        placeholder={f.props.placeholder}
      />
      <span class="bp-unit" aria-hidden="true">
        m
      </span>
    </div>
  );
});
`;export{e as default};