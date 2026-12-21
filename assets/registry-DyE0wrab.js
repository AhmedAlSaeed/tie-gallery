var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [tie, PressForm] = tieRegistry({
  fields: {
    ...kitFields,
    text: fieldKind('string', async () => ({ default: (await import('./fields')).PressText })),
    number: fieldKind('number', async () => ({ default: (await import('./fields')).PressNumber })),
    select: fieldKind('string', async () => ({ default: (await import('./fields')).PressSelect })),
    radio: fieldKind('string', async () => ({ default: (await import('./fields')).PressSwatch })),
  },
  wrapper: async () => ({ default: (await import('./fields')).FieldFrame }),
  vendors: [valibot],
});
`;export{e as default};