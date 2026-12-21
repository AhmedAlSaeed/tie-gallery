var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [tie, BotanicalForm, botanicalConfig] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).FieldFrame }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).BotanicalText })),
    select: fieldKind('string', async () => ({
      default: (await import('./fields')).BotanicalSelect,
    })),
    textarea: fieldKind('string', async () => ({
      default: (await import('./fields')).BotanicalTextarea,
    })),
  },
  vendors: [valibot],
});

type BotanicalScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const botanicalField = vendorField<BotanicalScope>(valibot);
`;export{e as default};