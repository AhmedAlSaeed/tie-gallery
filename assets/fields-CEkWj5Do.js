var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  createPrimitive,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice, slider, text, hints } from '@tiekit/form/primitives';
import { readSchema } from '@tiekit/form/adapter';
import { modulationOf } from './data';

type Placeholder = {
  readout?: boolean;
  readonly placeholder?: string;
  readonly maxLength?: number;
};
type Range = {
  readout?: boolean;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
};
type Options = {
  readonly options?: readonly { readonly value: string; readonly label: string }[];
};

function SignalFrame(props: TieWrapperProps<{ readout?: boolean }>): JSX.Element {
  const count = (): string | undefined =>
    props.f.props.readout && typeof props.f.value === 'string'
      ? \`\${props.f.value.length}/\${hints(props.f, ['maxLength'], { readSchema }).maxLength}\`
      : undefined;
  const gain = (): string | undefined =>
    props.f.props.readout && typeof props.f.value === 'number' ? \`\${props.f.value}%\` : undefined;
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="signal-field"
    >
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
      <FieldControl>{props.children}</FieldControl>
      <FieldError
        class="signal-error"
        render={(view) => <span aria-live="polite">{view.errors[0]}</span>}
      />
    </FieldWrapper>
  );
}

function SignalFieldset(props: TieWrapperProps<{ readout?: boolean }>): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset class="signal-fieldset" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError
          class="signal-error"
          render={(view) => <span aria-live="polite">{view.errors[0]}</span>}
        />
      </fieldset>
    </FieldWrapper>
  );
}

const signalField = createFieldFactory({
  wrappers: { field: SignalFrame, inline: SignalFieldset },
});

export const SignalCallsign = signalField((f: FieldOf<string, Placeholder>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} autocomplete="off" spellcheck={false} />;
});

export const SignalPayload = signalField((f: FieldOf<string, Placeholder & { rows?: number }>) => {
  const field = createPrimitive(text, f, { multiline: true });
  return <textarea {...field.inputProps()} />;
});

export const SignalBand = signalField((f: FieldOf<string, Options>) => {
  const api = createPrimitive(choice, f);
  return (
    <select {...api.selectProps()}>
      <For each={api.options()} keyed={false}>
        {(option) => <option {...api.optionProps(option().value)}>{option().label}</option>}
      </For>
    </select>
  );
});

export const SignalGain = signalField((f: FieldOf<number, Range>) => {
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

export const SignalModulation = signalField(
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
  { wrapper: 'inline' },
);
`;export{e as default};