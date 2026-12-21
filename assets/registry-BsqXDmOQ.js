var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

export const [checkoutTie, CheckoutForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).CheckoutFrame }),
    inline: async () => ({ default: (await import('./fields')).CheckoutInlineFrame }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).CheckoutText })),
    number: fieldKind('number', async () => ({
      default: (await import('./fields')).CheckoutQuantity,
    })),
    radio: fieldKind('string', async () => ({
      default: (await import('./fields')).CheckoutShipping,
    })),
  },
  section: async () => ({ default: (await import('./fields')).CheckoutSection }),
  vendors: [zodVendor],
});

type CheckoutScope = typeof checkoutTie extends Tie<infer Scope> ? Scope : never;

export const checkoutField = vendorField<CheckoutScope>(zodVendor);
`;export{e as default};