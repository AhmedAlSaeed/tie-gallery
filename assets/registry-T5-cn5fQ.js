var e=`import { fieldKind, vendorField, type HandlerContext, type Tie } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';
import { FORGOT_NOTICE, LOGIN_NOTICE } from './data';

const showResetNotice = ({ inject }: HandlerContext): void =>
  inject(LOGIN_NOTICE)?.setNotice(FORGOT_NOTICE);

export const [loginTie, LoginForm] = tieRegistry({
  wrap: 'frame',
  handlers: { showResetNotice },
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).LoginFrame }),
    inline: async () => ({ default: (await import('./fields')).LoginRememberFrame }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).LoginText })),
    checkbox: fieldKind('boolean', async () => ({
      default: (await import('./fields')).LoginRemember,
    })),
  },
  vendors: [zodVendor],
});

type LoginScope = typeof loginTie extends Tie<infer Scope> ? Scope : never;

export const loginField = vendorField<LoginScope>(zodVendor);
`;export{e as default};