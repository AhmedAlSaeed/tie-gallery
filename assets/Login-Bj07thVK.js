var e=`/** @jsxImportSource @solidjs/web */
import { createSignal, flush, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import { createTieForm, focusReceipt, injectForm, restartForm } from '@tiekit/form-solid';
import * as z from 'zod';
import { LOGIN_NOTICE, GUEST_EMAIL, PASSKEY_MODE, REMEMBER_MODE, VISIT_MODE } from './Login/data';
import { sessionFor } from './Login/logic';
import { LoginBrand, LoginSuccess } from './Login/parts';
import { LoginForm, loginField, loginTie } from './Login/registry';
import styles from './Login.css?inline';

const loginSchema = z.object({
  email: loginField({
    schema: z
      .string('Enter a valid email address.')
      .trim()
      .pipe(z.email('Enter a valid email address.')),
    type: 'text',
    props: {
      autocomplete: 'username',
      label: 'Email address',
      placeholder: 'you@studio.com',
      inputType: 'email',
    },
  }),
  password: loginField({
    schema: z.string('Use at least 6 characters.').min(6, 'Use at least 6 characters.'),
    type: 'text',
    props: {
      inputType: 'password',
      autocomplete: 'off',
      label: 'Password',
      description: 'Use at least six characters. Choose a demo password.',
      placeholder: 'At least 6 characters',
    },
  }),
  remember: loginField({
    schema: z.boolean(),
    type: 'checkbox',
    props: { label: 'Keep me signed in on this device' },
  }),
});

export const login = loginTie
  .schema(loginSchema)
  .defaults({ remember: true })
  .field('password', { type: 'text', on: { forgot: 'showResetNotice' } })
  .build({
    signIn: (value) => {
      const address = value.email.trim();
      return sessionFor(address, value.remember === false ? VISIT_MODE : REMEMBER_MODE);
    },
  });

export default function Login(): JSX.Element {
  const form = createTieForm(login);

  const live = injectForm(form);
  const [notice, setNotice] = createSignal('');
  form.provide(LOGIN_NOTICE.is({ notice, setNotice }));
  const [session, setSession] = createSignal<InferActionResult<typeof login, 'signIn'>>();

  let receipt: HTMLElement | undefined;
  const landed = focusReceipt(form);

  const passkey = (): void => {
    const raw = (live.value.email() ?? '').trim();
    const invalid = live.state.issues().some((issue) => issue.path === 'email');
    setNotice('');
    setSession(sessionFor(invalid || raw === '' ? GUEST_EMAIL : raw, PASSKEY_MODE));
    flush();
    receipt?.focus();
  };

  const reset = (): void => {
    const email = live.value.email() ?? '';
    const remember = live.value.remember();
    setSession(undefined);
    setNotice('');
    restartForm(form, { reset: () => form.load({ email, remember }) });
  };

  return (
    <section data-showcase="login" class="lgn-stage" aria-labelledby="lgn-title">
      <style>{styles}</style>
      <LoginBrand />
      <div class="lgn-panel">
        <div class="lgn-panel-top">
          <span>Account access</span>
          <span class="lgn-demo-pill">Demo</span>
        </div>

        <Show
          when={session()}
          keyed
          fallback={
            <div class="lgn-form-wrap">
              <div class="lgn-intro">
                <span class="lgn-eyebrow">Welcome back</span>
                <h3>Sign in to Kanso</h3>
                <p>Use any demo email and a six-character password. Nothing is sent or stored.</p>
              </div>

              <LoginForm
                form={form}
                idPrefix="lgn"
                class="lgn-form"
                action="signIn"
                layoutStyle="none"
                onSubmitted={(outcome) => {
                  setNotice('');
                  if (outcome.ok) setSession(outcome.result);
                }}
              >
                <button class="lgn-submit" type="submit" disabled={live.actions.signIn.pending}>
                  <span>Sign in</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </button>

                <div class="lgn-divider">
                  <span>or</span>
                </div>

                <button class="lgn-passkey" type="button" onClick={passkey}>
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <circle cx="7.5" cy="11" r="3.5" />
                    <path d="M11 11h8M16 11v3M13.5 11v2.5" />
                  </svg>
                  <span>Continue with a passkey</span>
                </button>
              </LoginForm>
            </div>
          }
        >
          {(current) => (
            <LoginSuccess
              session={current}
              ref={(element) => {
                receipt = element;
                landed(element);
              }}
              onReset={reset}
            />
          )}
        </Show>

        <div class="lgn-panel-foot">
          <span>Demo sign-in · No credentials</span>
          <span>Local preview</span>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};