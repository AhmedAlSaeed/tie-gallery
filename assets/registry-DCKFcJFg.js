var e=`import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';
import { fieldKind, vendorField, type Tie } from '@tiekit/form';

const valibot = valibotVendor();

export const [tie, ApplicationForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).AppFrame }),
    inline: async () => ({ default: (await import('./fields')).AppFieldset }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).AppText })),
    textarea: fieldKind('string', async () => ({
      default: (await import('./fields')).AppTextarea,
    })),
    radio: fieldKind('string', async () => ({ default: (await import('./fields')).AppTrack })),
  },
  vendors: [valibot],
});

type ApplicationScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const applicationField = vendorField<ApplicationScope>(valibot);
`;export{e as default};