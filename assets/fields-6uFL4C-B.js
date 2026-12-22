var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { choice, text as textPrimitive } from '@tiekit/form/primitives';

export const AppFrame = defineField((f: WrapOf<{ sensitive?: boolean }>) => {
  return (
    <FieldWrapper class="app-field">
      <div class="app-label-row">
        <FieldLabel />
        <Show when={f.props.sensitive}>
          <span class="app-private">Never stored</span>
        </Show>
      </div>
      <FieldControl />
      <FieldDescription class="app-hint" />
      <FieldError class="app-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const AppFieldset = defineField((f: WrapOf) => {
  return (
    <FieldWrapper class="app-field">
      <fieldset class="app-fieldset" aria-describedby={f.field.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl />
        <FieldError class="app-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
});

export const AppText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.input()}
    type={f.props.inputType ?? 'text'}
    autocomplete={
      f.props.inputType === 'email' ? 'email' : f.props.inputType === undefined ? 'name' : 'off'
    }
    placeholder={f.props.placeholder}
  />
));

export const AppTextarea = defineField((f: FieldOf<string, KitFieldProps<'textarea'>>) => {
  const statement = createPrimitive(textPrimitive, f, { multiline: true });
  return <textarea {...statement.inputProps()} />;
});

export const AppTrack = defineField((f: FieldOf<string, KitFieldProps<'radio'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <div class="app-tracks">
      <For each={f.props.options ?? []}>
        {(option) => (
          <label class={f.value === option.value ? 'app-track app-track-on' : 'app-track'}>
            <input {...field.radioProps(option.value)} />
            <span class="app-track-mark" aria-hidden="true" />
            <span>{option.label}</span>
          </label>
        )}
      </For>
    </div>
  );
});
`;export{e as default};