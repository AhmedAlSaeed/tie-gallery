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
import { choice } from '@tiekit/form/primitives';
import { harmonyOf } from './data';
import { normaliseHex } from './logic';

const extraClass = (value: unknown): string => (typeof value === 'string' ? \` \${value}\` : '');

function PaletteFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class={\`palette-field\${extraClass(props.f.props['className'])}\`}
    >
      <FieldLabel />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="palette-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

function PaletteFieldset(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset class="palette-fieldset" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="palette-error" render={(view) => view.errors[0]} />
      </fieldset>
    </FieldWrapper>
  );
}

function PaletteCheckFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="palette-check"
    >
      <FieldControl>{props.children}</FieldControl>
      <FieldLabel />
      <FieldError class="palette-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

const paletteField = createFieldFactory({
  wrappers: { field: PaletteFrame, inline: PaletteFieldset },
});

const paletteCheck = createFieldFactory({ wrappers: { field: PaletteCheckFrame } });

export const PaletteText = paletteField(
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

export const PaletteHarmony = paletteField(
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
  { wrapper: 'inline' },
);

export const PaletteSelect = paletteField((f: FieldOf<string, KitFieldProps<'select'>>) => {
  const mood = createPrimitive(choice, f);
  return (
    <select {...mood.selectProps()}>
      <For each={mood.options()} keyed={false}>
        {(option) => <option {...mood.optionProps(option().value)}>{option().label}</option>}
      </For>
    </select>
  );
});

export const PaletteAnchor = paletteCheck((f: FieldOf<boolean, KitFieldProps<'checkbox'>>) => (
  <input
    {...f.control}
    type="checkbox"
    checked={f.value === true}
    onChange={(event) => f.setValue(event.currentTarget.checked)}
    onBlur={() => f.markTouched()}
  />
));
`;export{e as default};