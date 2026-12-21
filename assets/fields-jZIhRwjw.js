var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  createPrimitive,
  inject,
  injectForm,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { choice, text } from '@tiekit/form/primitives';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { FieldBloom, FieldSprig } from './art';
import { FIELD_FAULTS, FIELD_INDEX, WRAP } from './data';

export function FieldFrame(props: TieWrapperProps): JSX.Element {
  const wrapStyle = inject(WRAP);
  const live = injectForm();
  const label = (): string =>
    typeof props.f.props.label === 'string' ? props.f.props.label : props.f.path;
  const description = (): string | undefined =>
    typeof props.f.props.description === 'string' && props.f.props.description !== ''
      ? props.f.props.description
      : undefined;
  const valid = (): boolean =>
    props.f.value !== undefined &&
    !live.state.issues().some((issue) => issue.path === props.f.path);
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="bot-frame"
      data-wrap={wrapStyle()}
      data-valid={valid() ? 'true' : 'false'}
      data-invalid={props.f.state.invalid ? 'true' : 'false'}
    >
      <span class="bot-frame-sprig" aria-hidden="true">
        <FieldSprig />
      </span>
      <div class="bot-frame-head">
        <span class="bot-frame-index" aria-hidden="true">
          {FIELD_INDEX[props.f.path] ?? '•'}
        </span>
        <FieldLabel class="bot-label">{label()}</FieldLabel>
      </div>
      <Show when={description()}>
        {(detail) => (
          <p class="bot-desc" id={props.f.ids.description}>
            {detail()}
          </p>
        )}
      </Show>
      <span class="bot-frame-bloom" aria-hidden="true">
        <FieldBloom />
      </span>
      <FieldControl class="bot-control">{props.children}</FieldControl>
      <FieldError
        class="bot-fault"
        render={(view) => (
          <Show when={view.errors[0]}>
            {(message) => (
              <p class="bot-handwritten" data-fault={FIELD_FAULTS[props.f.path] ?? 'Correction'}>
                <span class="bot-handwritten-nib" aria-hidden="true">
                  ✎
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

export const BotanicalText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} class="bot-input" />;
});
export const BotanicalSelect = defineField((f: FieldOf<string, KitFieldProps<'select'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <div class="bot-select-wrap">
      <select {...field.selectProps()} class="bot-select">
        <option {...field.placeholderProps()}>{f.props.placeholder}</option>
        <For each={field.options()} keyed={false}>
          {(option) => <option {...field.optionProps(option().value)}>{option().label}</option>}
        </For>
      </select>
      <span class="bot-select-arrow" aria-hidden="true">
        ⌄
      </span>
    </div>
  );
});
export const BotanicalTextarea = defineField((f: FieldOf<string, KitFieldProps<'textarea'>>) => {
  const field = createPrimitive(text, f, { multiline: true });
  return <textarea {...field.inputProps()} class="bot-textarea" rows={f.props.rows} />;
});
`;export{e as default};