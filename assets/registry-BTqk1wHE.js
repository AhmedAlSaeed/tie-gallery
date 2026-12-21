var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

export const [loginTie, LoginForm] = tieRegistry({
  fields: {
    ...kitFields,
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