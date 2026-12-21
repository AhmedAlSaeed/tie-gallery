var e=`import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';
import { fieldKind, vendorField, type Tie } from '@tiekit/form';

const valibot = valibotVendor();

export const [tie, TimeForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).TimeFrame }),
    inline: async () => ({ default: (await import('./fields')).TimeFieldset }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).TimeText })),
    textarea: fieldKind('string', async () => ({
      default: (await import('./fields')).TimeTextarea,
    })),
    date: fieldKind({ kind: 'string', format: 'date' }, async () => ({
      default: (await import('./fields')).TimeDate,
    })),
    radio: fieldKind('string', async () => ({ default: (await import('./fields')).TimeSeal })),
  },
  vendors: [valibot],
});

type TimeCapsuleScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const timeCapsuleField = vendorField<TimeCapsuleScope>(valibot);
`;export{e as default};