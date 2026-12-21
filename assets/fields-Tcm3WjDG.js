var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { choice } from '@tiekit/form/primitives';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { passOf } from './logic';

export const JoinFrame = defineField((_f: WrapOf) => {
  return (
    <FieldWrapper class="jnf-field">
      <FieldLabel />
      <FieldControl />
      <FieldError class="jnf-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const JoinPassFrame = defineField((f: WrapOf) => {
  return (
    <FieldWrapper>
      <fieldset class="jnf-fieldset" aria-describedby={f.field.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl />
        <FieldError class="jnf-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
});

export const JoinText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.control}
    type={f.props.inputType ?? 'text'}
    autocomplete={f.props.autocomplete}
    placeholder={f.props.placeholder}
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value)}
    onBlur={() => f.markTouched()}
  />
));

export const JoinPass = defineField(
  (f: FieldOf<string, KitFieldProps<'radio'>>) => {
    const field = createPrimitive(choice, f);
    return (
      <div class="jnf-passes">
        <For each={f.props.options ?? []}>
          {(option) => {
            const id = String(option.value);
            const info = passOf(id);
            return (
              <label class={f.value === id ? 'jnf-pass is-active' : 'jnf-pass'}>
                <input
                  {...field.itemProps(id)}
                  type="radio"
                  name={f.control.name}
                  value={id}
                  checked={f.value === id}
                  aria-invalid={f.control['aria-invalid']}
                  onBlur={() => f.markTouched()}
                />
                <span class="jnf-pass-top">
                  <span>{option.label}</span>
                  <span class="jnf-price">{info.price}</span>
                </span>
                <span class="jnf-pass-sub">{info.sub}</span>
              </label>
            );
          }}
        </For>
      </div>
    );
  },
  { wrap: 'inline' },
);
`;export{e as default};