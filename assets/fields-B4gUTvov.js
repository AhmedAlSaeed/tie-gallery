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
import { FIELD_TAGS } from './data';
import { swatchInfo } from './logic';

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
      class="pr-frame"
      data-path={props.f.path}
      data-invalid={props.f.state.invalid ? 'true' : 'false'}
    >
      <div class="pr-frame-head">
        <span class="pr-frame-tag" aria-hidden="true">
          {FIELD_TAGS[props.f.path] ?? 'FORM'}
        </span>
        <FieldLabel class="pr-label">{label()}</FieldLabel>
      </div>
      <Show when={description()}>
        {(detail) => (
          <p class="pr-desc" id={props.f.ids.description}>
            {detail()}
          </p>
        )}
      </Show>
      <FieldControl class="pr-control">{props.children}</FieldControl>
      <FieldError
        class="pr-error"
        render={(view) => (
          <Show when={view.errors[0]}>
            {(message) => (
              <p class="pr-misprint">
                <span class="pr-misprint-stamp" aria-hidden="true">
                  MISPRINT
                </span>
                <span class="pr-misprint-text">{message()}</span>
              </p>
            )}
          </Show>
        )}
      />
    </FieldWrapper>
  );
}

export const PressText = defineField((f: FieldOf<string, KitFieldProps<'text'>>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} class="pr-input" />;
});

export const PressNumber = defineField((f: FieldOf<number, KitFieldProps<'number'>>) => {
  const field = createPrimitive(number, f);
  return (
    <div class="pr-number-wrap">
      <input
        {...field.inputProps()}
        class="pr-input pr-input-number"
        placeholder={f.props.placeholder}
      />
      <span class="pr-number-unit" aria-hidden="true">
        copies
      </span>
    </div>
  );
});

export const PressSelect = defineField((f: FieldOf<string, KitFieldProps<'select'>>) => {
  const field = createPrimitive(choice, f);
  return (
    <div class="pr-select-wrap">
      <select {...field.selectProps()} class="pr-input pr-select">
        <option value="">{f.props.placeholder ?? 'Choose a sheet'}</option>
        <For each={field.options()} keyed={false}>
          {(option) => <option {...field.optionProps(option().value)}>{option().label}</option>}
        </For>
      </select>
      <span class="pr-select-caret" aria-hidden="true">
        ▾
      </span>
    </div>
  );
});

export const PressSwatch = defineField((f: FieldOf<string, KitFieldProps<'radio'>>) => {
  const attrs = () => f.control;
  const field = createPrimitive(choice, f);
  return (
    <div
      id={f.control.id}
      role="radiogroup"
      tabindex="-1"
      aria-labelledby={f.ids.label}
      aria-describedby={attrs()['aria-describedby']}
      aria-invalid={attrs()['aria-invalid']}
      aria-required={f.control.required === true ? 'true' : undefined}
      aria-disabled={f.control.disabled === true ? 'true' : undefined}
      class="pr-swatches"
      onFocusOut={(event) => {
        const next = event.relatedTarget;
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) f.markTouched();
      }}
    >
      <For each={f.props.options ?? []}>
        {(option, index) => (
          <label
            class={f.value === option.value ? 'pr-swatch is-picked' : 'pr-swatch'}
            data-picked={f.value === option.value ? 'true' : 'false'}
          >
            <input
              {...field.itemProps(option.value)}
              id={\`\${f.control.id}-\${index()}\`}
              class="pr-swatch-input"
              type="radio"
              name={f.control.name}
              aria-label={option.label}
              value={String(option.value)}
              checked={f.value === option.value}
            />
            <span
              class="pr-swatch-chip"
              style={{ background: swatchInfo(String(option.value)).color }}
              aria-hidden="true"
            />
            <span class="pr-swatch-copy">
              <strong>{option.label}</strong>
              <small>{swatchInfo(String(option.value)).note}</small>
            </span>
            <span class="pr-swatch-check" aria-hidden="true">
              ✓
            </span>
          </label>
        )}
      </For>
    </div>
  );
});
`;export{e as default};