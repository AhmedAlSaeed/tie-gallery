var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [briefTie, BriefForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).BriefFrame }),
    inline: async () => ({ default: (await import('./fields')).BriefFieldset }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).BriefText })),
    textarea: fieldKind('string', async () => ({
      default: (await import('./fields')).BriefTextarea,
    })),
    radio: fieldKind('string', async () => ({ default: (await import('./fields')).BriefPills })),
    toggleGroup: fieldKind('array', async () => ({
      default: (await import('./fields')).BriefServices,
    })),
  },
  vendors: [valibot],
});

type BriefScope = typeof briefTie extends Tie<infer Scope> ? Scope : never;

export const briefField = vendorField<BriefScope>(valibot);
`;export{e as default};