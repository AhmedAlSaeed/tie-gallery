var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  createPrimitive,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice, slider, text, hints } from '@tiekit/form/primitives';
import { readSchema } from '@tiekit/form/adapter';
import { modulationOf } from './data';

type Placeholder = {
  readonly placeholder?: string;
  readonly maxLength?: number;
};
type Range = {
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
};
type Options = {
  readonly options?: readonly { readonly value: string; readonly label: string }[];
};

export const SignalFrame = defineField((f: WrapOf<{ readout?: boolean }>) => {
  const count = (): string | undefined =>
    f.props.readout && typeof f.field.value === 'string'
      ? \`\${f.field.value.length}/\${hints(f.field, ['maxLength'], { readSchema }).maxLength}\`
      : undefined;
  const gain = (): string | undefined =>
    f.props.readout && typeof f.field.value === 'number' ? \`\${f.field.value}%\` : undefined;
  return (
    <FieldWrapper class="signal-field">
      <FieldLabel
        render={(view) => (
          <>
            {view.f.props.label}
            <Show when={gain()}>{(value) => <> · {value()}</>}</Show>
            <Show when={count()}>
              {(value) => (
                <>
                  {' '}
                  <span class="signal-count">{value()}</span>
                </>
              )}
            </Show>
          </>
        )}
      />
      <FieldControl />
      <FieldError
        class="signal-error"
        render={(view) => <span aria-live="polite">{view.errors[0]}</span>}
      />
    </FieldWrapper>
  );
});

export const SignalFieldset = defineField((f: WrapOf<{ readout?: boolean }>) => {
  return (
    <FieldWrapper>
      <fieldset class="signal-fieldset" aria-describedby={f.field.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl />
        <FieldError
          class="signal-error"
          render={(view) => <span aria-live="polite">{view.errors[0]}</span>}
        />
      </fieldset>
    </FieldWrapper>
  );
});

export const SignalCallsign = defineField((f: FieldOf<string, Placeholder>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} autocomplete="off" spellcheck={false} />;
});

export const SignalPayload = defineField((f: FieldOf<string, Placeholder & { rows?: number }>) => {
  const field = createPrimitive(text, f, { multiline: true });
  return <textarea {...field.inputProps()} />;
});

export const SignalBand = defineField((f: FieldOf<string, Options>) => {
  const api = createPrimitive(choice, f);
  return (
    <select {...api.selectProps()}>
      <For each={api.options()} keyed={false}>
        {(option) => <option {...api.optionProps(option().value)}>{option().label}</option>}
      </For>
    </select>
  );
});

export const SignalGain = defineField((f: FieldOf<number, Range>) => {
  const api = createPrimitive(slider, f);
  return (
    <input
      id={f.control.id}
      name={f.control.name}
      type="range"
      min={api.min()}
      max={api.max()}
      step={api.step()}
      value={Number(api.value() ?? api.min())}
      aria-invalid={f.control['aria-invalid'] === 'true' ? 'true' : undefined}
      aria-describedby={f.control['aria-describedby']}
      onInput={(event) => api.set(Number(event.currentTarget.value))}
      onBlur={() => f.markTouched()}
    />
  );
});

export const SignalModulation = defineField(
  (f: FieldOf<string, Options>) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...api.listProps()} class="signal-modes">
        <For each={api.options()} keyed={false}>
          {(option) => {
            const item = () => api.itemProps(option().value);
            const active = () => item()['aria-checked'] === 'true';
            return (
              <label class={active() ? 'signal-mode signal-mode-active' : 'signal-mode'}>
                <input
                  id={String(item()['id'])}
                  type="radio"
                  name={f.control.name}
                  value={String(option().value)}
                  checked={active()}
                  onChange={() => api.select(option().value)}
                />
                <strong>{option().label}</strong>
                <small>{modulationOf(String(option().value)).hint}</small>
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