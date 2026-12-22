var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, Show } from 'solid-js';
import {
  inject,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { LOGIN_NOTICE } from './data';
import { CheckIcon, EmailIcon, EyeIcon, EyeOffIcon, LockIcon } from './art';

type LoginTextProps = KitFieldProps<'text'>;

type LoginFrameEvents = { readonly onForgot?: () => void };

export const LoginFrame = defineField((f: WrapOf) => {
  const notice = inject(LOGIN_NOTICE);
  const forgot = (): void => {
    const raise = f.field.props['onForgot'];
    if (typeof raise === 'function') raise();
  };
  const password = (): boolean => f.field.props['inputType'] === 'password';
  return (
    <FieldWrapper class="lgn-field">
      <Show when={password()} fallback={<FieldLabel />}>
        <div class="lgn-label-row">
          <FieldLabel />
          <button type="button" class="lgn-forgot" onClick={forgot}>
            Forgot password?
          </button>
        </div>
      </Show>
      <FieldControl />
      <FieldError class="lgn-error" render={(view) => view.errors[0]} />
      <Show when={password() && notice().notice()}>
        <p class="lgn-notice" role="status">
          {notice().notice()}
        </p>
      </Show>
    </FieldWrapper>
  );
});

export const LoginRememberFrame = defineField((_f: WrapOf) => {
  return (
    <FieldWrapper class="lgn-remember-frame">
      <FieldLabel
        class="lgn-remember"
        render={(view) => (
          <>
            <FieldControl bare />
            <span class="lgn-check" aria-hidden="true">
              <CheckIcon />
            </span>
            {view.f.props.label ?? view.f.path}
          </>
        )}
      />
      <FieldError class="lgn-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
});

export const LoginText = defineField((f: FieldOf<string, LoginTextProps & LoginFrameEvents>) => {
  const [show, setShow] = createSignal(false);
  const password = (): boolean => f.props.inputType === 'password';
  return (
    <div class="lgn-input-wrap">
      <Show when={!password()} fallback={<LockIcon />}>
        <EmailIcon />
      </Show>
      <input
        {...f.control}
        type={password() ? (show() ? 'text' : 'password') : (f.props.inputType ?? 'text')}
        autocomplete={f.props.autocomplete}
        inputmode={f.props.inputType === 'email' ? 'email' : undefined}
        placeholder={f.props.placeholder}
        value={f.value ?? ''}
        onInput={(event) => f.setValue(event.currentTarget.value)}
        onBlur={() => f.markTouched()}
      />
      <Show when={password()}>
        <button
          type="button"
          class="lgn-reveal"
          aria-label={show() ? 'Hide password' : 'Show password'}
          aria-pressed={show() ? 'true' : 'false'}
          onClick={() => setShow((current) => !current)}
        >
          <Show when={show()} fallback={<EyeIcon />}>
            <EyeOffIcon />
          </Show>
        </button>
      </Show>
    </div>
  );
});

export const LoginRemember = defineField(
  (f: FieldOf<boolean, KitFieldProps<'checkbox'>>) => (
    <input
      {...f.control}
      type="checkbox"
      checked={f.value === true}
      onChange={(event) => f.setValue(event.currentTarget.checked)}
      onBlur={() => f.markTouched()}
    />
  ),
  { wrap: 'inline' },
);
`;export{e as default};