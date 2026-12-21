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
import { choice, slider, text } from '@tiekit/form/primitives';
import { cutoffHz, delayMs, shapeById } from './logic';

type Textual = { readonly placeholder?: string };
type Range = {
  unit?: 'Hz' | '%' | 'ms';
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
};
type Options = {
  readonly options?: readonly { readonly value: string; readonly label: string }[];
};

const errorLine = (message: string | undefined): JSX.Element => (
  <span aria-live="polite">{message}</span>
);

function SynthFrame(props: TieWrapperProps<{ unit?: 'Hz' | '%' | 'ms' }>): JSX.Element {
  const readout = (): string | undefined => {
    const format = props.f.props.unit;
    return format === undefined || typeof props.f.value !== 'number'
      ? undefined
      : format === 'Hz'
        ? \`\${cutoffHz(props.f.value)} Hz\`
        : format === 'ms'
          ? \`\${delayMs(props.f.value)} ms\`
          : \`\${props.f.value}%\`;
  };
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="synth-field"
    >
      <FieldLabel
        render={(view) => (
          <>
            {view.f.props.label}{' '}
            <Show when={readout()}>
              {(reading) => <output for={view.control.id}>{reading()}</output>}
            </Show>
          </>
        )}
      />
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="synth-error" render={(view) => errorLine(view.errors[0])} />
    </FieldWrapper>
  );
}

function SynthFieldset(props: TieWrapperProps<{ unit?: 'Hz' | '%' | 'ms' }>): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink}>
      <fieldset class="synth-fieldset" aria-describedby={props.f.control['aria-describedby']}>
        <FieldLabel as="legend" />
        <FieldControl>{props.children}</FieldControl>
        <FieldError class="synth-error" render={(view) => errorLine(view.errors[0])} />
      </fieldset>
    </FieldWrapper>
  );
}

const synthField = createFieldFactory({
  wrappers: { field: SynthFrame, inline: SynthFieldset, none: undefined },
});

export const SynthName = synthField((f: FieldOf<string, Textual>) => {
  const field = createPrimitive(text, f);
  return <input {...field.inputProps()} autocomplete="off" spellcheck={false} />;
});

export const SynthLevel = synthField((f: FieldOf<number, Range>) => {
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

export const SynthShape = synthField(
  (f: FieldOf<string, Options>) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...api.listProps()} class="synth-shapes">
        <For each={api.options()} keyed={false}>
          {(option) => {
            const item = () => api.itemProps(option().value);
            const active = () => item()['aria-checked'] === 'true';
            const shape = () => shapeById(String(option().value));
            return (
              <label class={active() ? 'synth-shape synth-shape-active' : 'synth-shape'}>
                <input
                  id={String(item()['id'])}
                  type="radio"
                  name={f.control.name}
                  value={String(option().value)}
                  checked={active()}
                  onChange={() => api.select(option().value)}
                />
                <svg viewBox="0 0 44 16" class="synth-shape-icon" aria-hidden="true">
                  <path
                    d={shape().icon}
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="synth-shape-copy">
                  <strong>{option().label}</strong>
                  <small>{shape().hint}</small>
                </span>
              </label>
            );
          }}
        </For>
      </div>
    );
  },
  { wrapper: 'inline' },
);

export const SynthOverdrive = synthField(
  (f: FieldOf<boolean, { readonly label?: string }>) => (
    <div class="synth-toggle-wrap">
      <label class="synth-toggle">
        <input
          id={f.control.id}
          name={f.control.name}
          type="checkbox"
          checked={f.value === true}
          disabled={f.control.disabled === true}
          onChange={(event) => f.setValue(event.currentTarget.checked)}
          onBlur={() => f.markTouched()}
        />
        <span class="synth-toggle-track" aria-hidden="true">
          <span class="synth-toggle-thumb" />
        </span>
        <span class="synth-toggle-copy">
          <strong>{f.props.label}</strong>
          <small>{f.value === true ? 'Saturated' : 'Clean signal'}</small>
        </span>
      </label>
    </div>
  ),
  { wrapper: 'none' },
);
`;export{e as default};