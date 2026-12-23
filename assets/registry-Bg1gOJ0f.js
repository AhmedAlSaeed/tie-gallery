var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [tie, RailForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    stop: async () => (await import('./fields')).RailStop,
    frame: async () => (await import('./fields')).FieldFrame,
    text: fieldKind('string', async () => (await import('./fields')).RailText),
    date: fieldKind(
      { kind: 'string', format: 'date' },
      async () => (await import('./fields')).RailDate,
    ),
    select: fieldKind('string', async () => (await import('./fields')).RailSelect),
    radio: fieldKind('string', async () => (await import('./fields')).RailRadio),
  },
  vendors: [valibot],
});

type RailScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const railField = vendorField<RailScope>(valibot);
`;export{e as default};