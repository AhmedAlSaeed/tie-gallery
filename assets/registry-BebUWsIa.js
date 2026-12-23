var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';

const valibot = valibotVendor();

export const [tie, DispatchForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => (await import('./fields')).FieldFrame,
    text: fieldKind('string', async () => (await import('./fields')).DispatchText),
    select: fieldKind('string', async () => (await import('./fields')).DispatchSelect),
    textarea: fieldKind('string', async () => (await import('./fields')).DispatchTextarea),
    grid: async () => (await import('./fields')).DispatchGrid,
  },
  vendors: [valibot],
});

type DispatchScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const dispatchField = vendorField<DispatchScope>(valibot);
`;export{e as default};