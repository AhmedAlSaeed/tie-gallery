var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  createPrimitive,
  inject,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldDescription,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { choice, text } from '@tiekit/form/primitives';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { FieldBloom, FieldSprig } from './art';
import { WRAP } from './data';

export const FieldFrame = defineField((f: WrapOf<{ index?: string; fault?: string }>) => {
  const wrapStyle = inject(WRAP);
  return (
    <FieldWrapper class="bot-frame" data-wrap={wrapStyle()}>
      <span class="bot-frame-sprig" aria-hidden="true">
        <FieldSprig />
      </span>
      <div class="bot-frame-head">
        <span class="bot-frame-index" aria-hidden="true">
          {f.props.index ?? '•'}
        </span>
        <FieldLabel class="bot-label" />
      </div>
      <FieldDescription class="bot-desc" />
      <span class="bot-frame-bloom" aria-hidden="true">
        <FieldBloom />
      </span>
      <FieldControl class="bot-control" />
      <FieldError
        class="bot-fault"
        render={(view) => (
          <Show when={view.errors[0]}>
            {(message) => (
              <p class="bot-handwritten" data-fault={f.props.fault ?? 'Correction'}>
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
});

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