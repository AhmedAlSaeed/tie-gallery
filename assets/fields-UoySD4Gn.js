var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { choice } from '@tiekit/form/primitives';
import { harmonyOf } from './data';
import { normaliseHex } from './logic';

const extraClass = (value: unknown): string => (typeof value === 'string' ? \` \${value}\` : '');

export const PaletteFrame = defineField((f: WrapOf) => {
  return (
    <FieldWrapper class={\`palette-field\${extraClass(f.field.props['className'])}\`}>
      <FieldLabel />
      <FieldControl />
      <FieldError class="palette-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const PaletteFieldset = defineField((f: WrapOf) => {
  return (
    <FieldWrapper>
      <fieldset class="palette-fieldset" aria-describedby={f.field.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl />
        <FieldError class="palette-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
});

export const PaletteCheckFrame = defineField((_f: WrapOf) => {
  return (
    <FieldWrapper class="palette-check">
      <FieldControl />
      <FieldLabel />
      <FieldError class="palette-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const PaletteText = defineField(
  (f: FieldOf<string, KitFieldProps<'text'> & { color?: boolean }>) => {
    const valid = (): string | undefined => normaliseHex(f.value ?? '') ?? undefined;
    const seed = (): boolean => f.props.color === true;
    return (
      <>
        <input
          {...f.control}
          type="text"
          autocomplete="off"
          spellcheck={seed() ? false : undefined}
          placeholder={f.props.placeholder}
          value={f.value ?? ''}
          onInput={(event) => f.setValue(event.currentTarget.value)}
          onBlur={() => f.markTouched()}
        />
        <Show when={seed()}>
          <label class="palette-picker">
            <span class="palette-picker-caption">Pick</span>
            <input
              type="color"
              value={valid() ?? '#ff5a36'}
              onInput={(event) => f.setValue(event.currentTarget.value)}
              onBlur={() => f.markTouched()}
            />
          </label>
        </Show>
      </>
    );
  },
);

export const PaletteHarmony = defineField(
  (f: FieldOf<string, KitFieldProps<'radio'>>) => (
    <div class="palette-harmonies">
      <For each={f.props.options ?? []}>
        {(option) => (
          <label
            class={
              f.value === option.value
                ? 'palette-harmony palette-harmony-active'
                : 'palette-harmony'
            }
          >
            <input
              type="radio"
              name={f.control.name}
              value={option.value}
              checked={f.value === option.value}
              aria-invalid={f.control['aria-invalid']}
              onChange={() => f.setValue(option.value)}
              onBlur={() => f.markTouched()}
            />
            <strong>{option.label}</strong>
            <small>{harmonyOf(option.value).note}</small>
          </label>
        )}
      </For>
    </div>
  ),
  { wrap: 'inline' },
);

export const PaletteSelect = defineField((f: FieldOf<string, KitFieldProps<'select'>>) => {
  const mood = createPrimitive(choice, f);
  return (
    <select {...mood.selectProps()}>
      <For each={mood.options()} keyed={false}>
        {(option) => <option {...mood.optionProps(option().value)}>{option().label}</option>}
      </For>
    </select>
  );
});

export const PaletteAnchor = defineField(
  (f: FieldOf<boolean, KitFieldProps<'checkbox'>>) => (
    <input
      {...f.control}
      type="checkbox"
      checked={f.value === true}
      onChange={(event) => f.setValue(event.currentTarget.checked)}
      onBlur={() => f.markTouched()}
    />
  ),
  { wrap: 'check' },
);
`;export{e as default};