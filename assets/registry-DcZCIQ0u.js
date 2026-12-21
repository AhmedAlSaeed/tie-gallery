var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [joinTie, JoinForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).JoinFrame }),
    inline: async () => ({ default: (await import('./fields')).JoinPassFrame }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).JoinText })),
    radio: fieldKind('string', async () => ({ default: (await import('./fields')).JoinPass })),
  },
  vendors: [valibot],
});

type JoinScope = typeof joinTie extends Tie<infer Scope> ? Scope : never;

export const joinField = vendorField<JoinScope>(valibot);
`;export{e as default};