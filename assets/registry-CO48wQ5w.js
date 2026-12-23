var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [tie, PressForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => (await import('./fields')).FieldFrame,
    text: fieldKind('string', async () => (await import('./fields')).PressText),
    number: fieldKind('number', async () => (await import('./fields')).PressNumber),
    select: fieldKind('string', async () => (await import('./fields')).PressSelect),
    radio: fieldKind('string', async () => (await import('./fields')).PressSwatch),
  },
  vendors: [valibot],
});
`;export{e as default};