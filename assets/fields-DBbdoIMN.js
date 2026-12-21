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
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { text as textPrimitive } from '@tiekit/form/primitives';

const labelOf = (f: {
  readonly path: string;
  readonly props: { readonly label?: string };
}): string => (typeof f.props.label === 'string' ? f.props.label : f.path);

function AppFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="app-field">
      <div class="app-label-row">
        <FieldLabel render={(view) => labelOf(view.f)} />
        <Show when={props.f.path === 'passphrase'}>
          <span class="app-private">Never stored</span>
        </Show>
      </div>
      <FieldControl>{props.children}</FieldControl>
      <Show when={typeof props.f.props.description === 'string'}>
        <p class="app-hint">{props.f.props.description}</p>
      </Show>
      <FieldError class="app-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

function AppFieldset(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="app-field">
      <fieldset class="app-fieldset" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="app-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
}

const appField = createFieldFactory({
  wrappers: { field: AppFrame, inline: AppFieldset },
});

export const AppText = appField((f: FieldOf<string, KitFieldProps<'text'>>) => (
  <input
    {...f.control}
    type={f.props.inputType ?? 'text'}
    autocomplete={f.path === 'fullName' ? 'name' : f.path === 'email' ? 'email' : 'off'}
    placeholder={f.props.placeholder}
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value)}
    onBlur={() => f.markTouched()}
  />
));

export const AppTextarea = appField((f: FieldOf<string, KitFieldProps<'textarea'>>) => {
  const statement = createPrimitive(textPrimitive, f, { multiline: true });
  return <textarea {...statement.inputProps()} />;
});

export const AppTrack = appField((f: FieldOf<string, KitFieldProps<'radio'>>) => (
  <div class="app-tracks">
    <For each={f.props.options ?? []}>
      {(option) => (
        <label class={f.value === option.value ? 'app-track app-track-on' : 'app-track'}>
          <input
            type="radio"
            name={f.control.name}
            value={option.value}
            checked={f.value === option.value}
            aria-invalid={f.control['aria-invalid']}
            onChange={() => f.setValue(option.value)}
            onBlur={() => f.markTouched()}
          />
          <span class="app-track-mark" aria-hidden="true" />
          <span>{option.label}</span>
        </label>
      )}
    </For>
  </div>
));
`;export{e as default};