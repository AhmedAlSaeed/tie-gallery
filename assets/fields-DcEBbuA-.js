var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  inject,
  FieldControl,
  FieldError,
  FieldLabel,
  FieldWrapper,
  type TieWrapperProps,
} from '@tiekit/form-solid';
import { createFieldFactory, type FieldOf } from '@tiekit/form-solid/define-field';
import type { KitFieldProps } from '@tiekit/form/adapter';
import { LOGIN_NOTICE, FORGOT_NOTICE } from './data';
import { CheckIcon, EmailIcon, EyeIcon, EyeOffIcon, LockIcon } from './art';

const AUTOCOMPLETE: Readonly<Record<string, string>> = {
  email: 'username',
  password: 'off',
};

function LoginFrame(props: TieWrapperProps): JSX.Element {
  const notice = inject(LOGIN_NOTICE);
  const password = (): boolean => props.f.path === 'password';
  return (
    <FieldWrapper f={props.f} wrapper={props.wrapper} errorSink={props.errorSink} class="lgn-field">
      <Show when={password()} fallback={<FieldLabel />}>
        <div class="lgn-label-row">
          <FieldLabel />
          <button
            type="button"
            class="lgn-forgot"
            onClick={() => notice().setNotice(FORGOT_NOTICE)}
          >
            Forgot password?
          </button>
        </div>
      </Show>
      <FieldControl>{props.children}</FieldControl>
      <FieldError class="lgn-error" render={(view) => view.errors[0]} />
      <Show when={password() && notice().notice()}>
        <p class="lgn-notice" role="status">
          {notice().notice()}
        </p>
      </Show>
    </FieldWrapper>
  );
}

function LoginRememberFrame(props: TieWrapperProps): JSX.Element {
  return (
    <FieldWrapper
      f={props.f}
      wrapper={props.wrapper}
      errorSink={props.errorSink}
      class="lgn-remember-frame"
    >
      <FieldLabel
        class="lgn-remember"
        render={(view) => (
          <>
            {props.children}
            <span class="lgn-check" aria-hidden="true">
              <CheckIcon />
            </span>
            {typeof view.f.props.label === 'string' ? view.f.props.label : view.f.path}
          </>
        )}
      />
      <FieldError class="lgn-error" render={(view) => view.errors[0]} />
    </FieldWrapper>
  );
}

const loginField = createFieldFactory({
  wrappers: { field: LoginFrame, inline: LoginRememberFrame },
});

export const LoginText = loginField((f: FieldOf<string, KitFieldProps<'text'>>) => {
  const [show, setShow] = createSignal(false);
  const password = (): boolean => f.path === 'password';
  return (
    <div class="lgn-input-wrap">
      <Show when={f.path !== 'password'} fallback={<LockIcon />}>
        <EmailIcon />
      </Show>
      <input
        {...f.control}
        type={password() ? (show() ? 'text' : 'password') : (f.props.inputType ?? 'text')}
        autocomplete={AUTOCOMPLETE[f.path]}
        inputmode={f.path === 'email' ? 'email' : undefined}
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

export const LoginRemember = loginField(
  (f: FieldOf<boolean, KitFieldProps<'checkbox'>>) => (
    <input
      {...f.control}
      type="checkbox"
      checked={f.value === true}
      onChange={(event) => f.setValue(event.currentTarget.checked)}
      onBlur={() => f.markTouched()}
    />
  ),
  { wrapper: 'inline' },
);
`;export{e as default};