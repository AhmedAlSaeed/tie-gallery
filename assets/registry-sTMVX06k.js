var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [tie, ReefForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    station: async () => (await import('./fields')).ReefStation,
    frame: async () => (await import('./fields')).FieldFrame,
    text: fieldKind('string', async () => (await import('./fields')).ReefText),
    textarea: fieldKind('string', async () => (await import('./fields')).ReefTextarea),
    select: fieldKind('string', async () => (await import('./fields')).ReefSelect),
    radio: fieldKind('string', async () => (await import('./fields')).ReefRadio),
  },
  vendors: [valibot],
});

type ReefScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const reefField = vendorField<ReefScope>(valibot);
`;export{e as default};