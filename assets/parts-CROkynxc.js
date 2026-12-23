var e=`/** @jsxImportSource @solidjs/web */
import type { InferActionResult } from '@tiekit/form';
import type { login } from '../Login';
import { BrandArt, LogoMark, SuccessArt } from './art';
import { initials } from './logic';

export function LoginBrand() {
  return (
    <div class="lgn-brand">
      <div class="lgn-brand-top">
        <span class="lgn-logo">
          <LogoMark />
          Kanso
        </span>
        <span class="lgn-status">
          <i aria-hidden="true" />
          All systems quiet
        </span>
      </div>

      <BrandArt />

      <div class="lgn-brand-copy">
        <span class="lgn-eyebrow">Calm workspace · 2027</span>
        <h2 id="lgn-title" class="lgn-headline">
          Less noise.
          <br />
          More <em>signal.</em>
        </h2>
        <p>One quiet place for notes, plans and the work that matters tomorrow.</p>
      </div>

      <div class="lgn-brand-foot">
        <span>Kanso Labs</span>
        <span>Built for slow thinking</span>
      </div>
    </div>
  );
}

export function LoginSuccess(props: {
  readonly session: InferActionResult<typeof login, 'signIn'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}) {
  return (
    <div
      ref={props.ref}
      class="lgn-success"
      role="group"
      tabindex={-1}
      aria-labelledby="lgn-done-kicker lgn-done-title"
    >
      <div class="lgn-avatar" aria-hidden="true">
        {initials(props.session.name)}
      </div>
      <span id="lgn-done-kicker" class="lgn-eyebrow">
        Signed in
      </span>
      <h3 id="lgn-done-title">You&apos;re in, {props.session.name}.</h3>
      <p>
        This is a local demo session for <strong>{props.session.email}</strong>. No credentials were
        checked and nothing was sent anywhere.
      </p>
      <div class="lgn-session">
        <div>
          <span>Session</span>
          <strong>{props.session.mode}</strong>
        </div>
        <div>
          <span>Workspace</span>
          <strong>Personal · Demo</strong>
        </div>
      </div>
      <SuccessArt />
      <button class="lgn-signout" type="button" onClick={props.onReset}>
        Sign out of demo
      </button>
    </div>
  );
}
`;export{e as default};