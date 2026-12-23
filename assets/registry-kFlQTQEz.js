var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [briefTie, BriefForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => (await import('./fields')).BriefFrame,
    inline: async () => (await import('./fields')).BriefFieldset,
    text: fieldKind('string', async () => (await import('./fields')).BriefText),
    textarea: fieldKind('string', async () => (await import('./fields')).BriefTextarea),
    radio: fieldKind('string', async () => (await import('./fields')).BriefPills),
    toggleGroup: fieldKind('array', async () => (await import('./fields')).BriefServices),
  },
  vendors: [valibot],
});

type BriefScope = typeof briefTie extends Tie<infer Scope> ? Scope : never;

export const briefField = vendorField<BriefScope>(valibot);
`;export{e as default};