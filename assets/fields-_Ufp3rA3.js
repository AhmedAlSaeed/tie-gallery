var e=`/** @jsxImportSource @solidjs/web */
import { createContext, Show, useContext } from 'solid-js';
import type { Accessor } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { placeholderOf, unitOf, type Problem } from './logic';

export interface VaultFieldView {
  readonly current: Accessor<Problem>;
  readonly setInput: (element: HTMLInputElement) => void;
}

export const VaultGameContext = createContext<VaultFieldView>();

function VaultFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="vlt-field">
      <FieldLabel
        class="vlt-field-label"
        render={(view) => (
          <>
            <span>{view.f.props.label}</span>
            <span class="vlt-points" id={view.f.ids.description}>
              {view.f.props.description}
            </span>
          </>
        )}
      />
      <FieldControl class="vlt-input-wrap">{props.children}</FieldControl>
      <FieldError
        class="vlt-wrong"
        render={(view) => (
          <Show when={view.issues.find((issue) => issue.source !== 'server')?.message}>
            {(message) => (
              <>
                <strong>Check the format.</strong>
                <span>{message()}</span>
              </>
            )}
          </Show>
        )}
      />
    </FieldWrapper>
  );
}

const vaultField = createFieldFactory({ wrappers: { field: VaultFrame } });

export const VaultAnswer = vaultField((f: FieldOf<string, KitFieldProps<'text'>>) => {
  const view = useContext(VaultGameContext);
  if (view === undefined) throw new TypeError('VaultAnswer needs a VaultGameContext provider.');
  return (
    <>
      <input
        {...f.control}
        class="vlt-input"
        type="text"
        inputmode={view.current().kind === 'fractions' ? 'text' : 'numeric'}
        autocomplete="off"
        spellcheck={false}
        placeholder={placeholderOf(view.current())}
        value={f.value ?? ''}
        ref={(element) => view.setInput(element)}
        onInput={(event) => f.setValue(event.currentTarget.value)}
        onBlur={() => f.markTouched()}
      />
      <span class="vlt-unit" aria-hidden="true">
        {unitOf(view.current())}
      </span>
    </>
  );
});
`;export{e as default};