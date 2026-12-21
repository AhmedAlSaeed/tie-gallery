var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { choice } from '@tiekit/form/primitives';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { passOf } from './logic';

const AUTOCOMPLETE: Readonly<Record<string, string>> = {
  name: 'name',
  email: 'email',
};

function JoinFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="jnf-field">
      <FieldLabel />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="jnf-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

function JoinPassFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset class="jnf-fieldset" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="jnf-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
}

const joinField = createFieldFactory({
  wrappers: { field: JoinFrame, inline: JoinPassFrame },
});

export const JoinText = joinField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.control}
    type={f.props.inputType ?? 'text'}
    autocomplete={AUTOCOMPLETE[f.path]}
    placeholder={f.props.placeholder}
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value)}
    onBlur={() => f.markTouched()}
  />
));

export const JoinPass = joinField(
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
  { wrapper: 'inline' },
);
`;export{e as default};