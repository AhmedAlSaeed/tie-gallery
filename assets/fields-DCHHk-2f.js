var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';

import {
  createPrimitive,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldDescription,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type NodeOf, type FieldOf } from '@tiekit/form-solid/define-field';
import { choice, text } from '@tiekit/form/primitives';

export const FieldFrame = defineField((f: WrapOf<{ faultCode?: string }>) => {
  return (
    <FieldWrapper class="dsp-frame">
      <div class="dsp-frame-head">
        <span class="dsp-frame-port" aria-hidden="true" />
        <FieldLabel class="dsp-label" />
        <span class="dsp-frame-code" aria-hidden="true">
          {f.props.faultCode ?? 'SYS'}
        </span>
      </div>
      <FieldDescription class="dsp-desc" />
      <FieldControl class="dsp-control" />
      <FieldError
        class="dsp-fault"
        render={(view) => (
          <Show when={view.errors[0]}>
            {(message) => (
              <p class="dsp-fault-line">
                <span class="dsp-fault-lamp" aria-hidden="true" />
                <span class="dsp-fault-tag">FAULT {f.props.faultCode ?? 'SYS'}</span>
                <span>{message()}</span>
              </p>
            )}
          </Show>
        )}
      />
    </FieldWrapper>
  );
});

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

export const DispatchGrid = defineField((f: NodeOf<{ readonly columns?: number }>) => {
  return (
    <div data-tie-grid="" data-columns={f.props.columns}>
      {f.children}
    </div>
  );
});
`;export{e as default};