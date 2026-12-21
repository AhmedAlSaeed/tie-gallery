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
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice, text } from '@tiekit/form/primitives';
import { FAULT_CODES } from './data';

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
      class="dsp-frame"
      data-invalid={props.f.state.invalid ? 'true' : 'false'}
      data-filled={
        props.f.value === undefined || String(props.f.value).trim() === '' ? 'false' : 'true'
      }
    >
      <div class="dsp-frame-head">
        <span class="dsp-frame-port" aria-hidden="true" />
        <FieldLabel class="dsp-label">{label()}</FieldLabel>
        <span class="dsp-frame-code" aria-hidden="true">
          {FAULT_CODES[props.f.path] ?? 'SYS'}
        </span>
      </div>
      <Show when={description()}>
        {(line) => (
          <p class="dsp-desc" id={props.f.ids.description}>
            {line()}
          </p>
        )}
      </Show>
      <FieldControl class="dsp-control">{props.children}</FieldControl>
      <FieldError
        class="dsp-fault"
        render={(view) => (
          <Show when={view.errors[0]}>
            {(message) => (
              <p class="dsp-fault-line">
                <span class="dsp-fault-lamp" aria-hidden="true" />
                <span class="dsp-fault-tag">FAULT {FAULT_CODES[props.f.path] ?? 'SYS'}</span>
                <span>{message()}</span>
              </p>
            )}
          </Show>
        )}
      />
    </FieldWrapper>
  );
}

type Textual = {
  readonly label?: string;
  readonly description?: string;
  readonly placeholder?: string;
  readonly inputType?: 'text' | 'email' | 'tel';
};

type Lines = Textual & { readonly rows?: number };

type Choices = Textual & {
  readonly options?: readonly { readonly value: string; readonly label: string }[];
};

export const DispatchText = defineField((f: FieldOf<string, Textual>) => {
  const field = createPrimitive(text, f);
  return (
    <div class="dsp-input-shell">
      <span class="dsp-input-prompt" aria-hidden="true">
        ›
      </span>
      <input {...field.inputProps()} class="dsp-input" autocomplete="off" spellcheck={false} />
    </div>
  );
});

export const DispatchSelect = defineField((f: FieldOf<string, Choices>) => {
  const api = createPrimitive(choice, f);
  return (
    <div class="dsp-select-wrap">
      <select {...api.selectProps()} class="dsp-select">
        <option {...api.placeholderProps()}>{f.props.placeholder ?? 'Select'}</option>
        <For each={api.options()} keyed={false}>
          {(option) => <option {...api.optionProps(option().value)}>{option().label}</option>}
        </For>
      </select>
      <span class="dsp-select-caret" aria-hidden="true">
        ▾
      </span>
    </div>
  );
});

export const DispatchTextarea = defineField((f: FieldOf<string, Lines>) => {
  const field = createPrimitive(text, f, { multiline: true });
  return <textarea {...field.inputProps()} class="dsp-textarea" rows={f.props.rows ?? 2} />;
});

export function DispatchGrid(props: {
  readonly props: { readonly columns?: number };
  readonly children: JSX.Element;
}): JSX.Element {
  return (
    <div data-tie-grid="" data-columns={props.props.columns}>
      {props.children}
    </div>
  );
}
`;export{e as default};