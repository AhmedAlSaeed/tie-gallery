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
      class="rail-field"
      data-invalid={props.f.state.invalid ? 'true' : 'false'}
      data-filled={
        props.f.value === undefined || String(props.f.value).trim() === '' ? 'false' : 'true'
      }
    >
      <div class="rail-field-head">
        <span class="rail-field-mark" aria-hidden="true" />
        <FieldLabel class="rail-label" />
      </div>
      <Show when={description()}>
        {(hint) => (
          <p class="rail-hint" id={props.f.ids.description}>
            {hint()}
          </p>
        )}
      </Show>
      <FieldControl class="rail-control">{props.children}</FieldControl>
      <FieldError
        class="rail-fault"
        render={(view) => (
          <Show when={view.errors.length > 0}>
            <span class="rail-punch">
              <span class="rail-punch-hole" aria-hidden="true" />
              <span class="rail-punch-text">{view.errors.join(' · ')}</span>
            </span>
          </Show>
        )}
      />
    </FieldWrapper>
  );
}

export const RailText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} class="rail-input" />;
});

export const RailDate = defineField((f: FieldOf<string, KitFieldProps<'date'>>) => (
  <input
    {...f.control}
    class="rail-input"
    type="date"
    value={f.value ?? ''}
    onInput={(event) => f.setValue(event.currentTarget.value || undefined)}
    onBlur={() => f.markTouched()}
  />
));

export const RailSelect = defineField((f: FieldOf<string, KitFieldProps<'select'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <div class="rail-select-wrap">
      <select {...field.selectProps()} class="rail-select">
        <option {...field.placeholderProps()}>{f.props.placeholder ?? 'Select'}</option>
        <For each={field.options()} keyed={false}>
          {(option) => <option {...field.optionProps(option().value)}>{option().label}</option>}
        </For>
      </select>
      <span class="rail-select-arrow" aria-hidden="true">
        ▾
      </span>
    </div>
  );
});

export const RailRadio = defineField((f: FieldOf<string, KitFieldProps<'radio'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <div {...field.listProps()} onKeyDown={undefined} class="rail-options">
      <For each={f.props.options ?? []}>
        {(option, index) => (
          <label
            class={\`rail-option\${f.value === String(option.value) ? ' is-on' : ''}\${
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
            <span class="rail-option-mark" aria-hidden="true">
              {String(index() + 1).padStart(2, '0')}
            </span>
            <span class="rail-option-label">{option.label}</span>
          </label>
        )}
      </For>
    </div>
  );
});
`;export{e as default};