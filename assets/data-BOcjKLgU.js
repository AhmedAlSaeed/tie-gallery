var e=`import { token } from '@tiekit/form/registry';

export const LOGIN_NOTICE = token<{
  readonly notice: () => string;
  readonly setNotice: (message: string) => void;
}>('login-notice');

export const GUEST_EMAIL = 'guest@kanso.demo';

export const FORGOT_NOTICE = 'Demo only — password reset emails are not sent.';

export const REMEMBER_MODE = 'Remember me · Demo';
export const VISIT_MODE = 'Signed in for this visit';
export const PASSKEY_MODE = 'Passkey demo';
`;export{e as default};