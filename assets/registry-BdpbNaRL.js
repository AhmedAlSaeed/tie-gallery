var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [tie, BlueprintForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).FieldFrame }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).BlueprintText })),
    number: fieldKind('number', async () => ({
      default: (await import('./fields')).BlueprintNumber,
    })),
    select: fieldKind('string', async () => ({
      default: (await import('./fields')).BlueprintSelect,
    })),
    textarea: fieldKind('string', async () => ({
      default: (await import('./fields')).BlueprintTextarea,
    })),
  },
  vendors: [valibot],
});

type BlueprintScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const blueprintField = vendorField<BlueprintScope>(valibot);
`;export{e as default};