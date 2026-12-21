var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';

const valibot = valibotVendor();

export const [tie, DispatchForm] = tieRegistry({
  fields: {
    text: fieldKind('string', async () => ({ default: (await import('./fields')).DispatchText })),
    select: fieldKind('string', async () => ({
      default: (await import('./fields')).DispatchSelect,
    })),
    textarea: fieldKind('string', async () => ({
      default: (await import('./fields')).DispatchTextarea,
    })),
  },
  nodes: { grid: async () => ({ default: (await import('./fields')).DispatchGrid }) },
  wrapper: async () => ({ default: (await import('./fields')).FieldFrame }),
  vendors: [valibot],
});

type DispatchScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const dispatchField = vendorField<DispatchScope>(valibot);
`;export{e as default};