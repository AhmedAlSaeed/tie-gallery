var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

export const [tie, GridForm, gridConfig] = tieRegistry({
  fields: {
    ...kitFields,
    text: fieldKind('string', async () => ({ default: (await import('./fields')).GridText })),
    select: fieldKind('string', async () => ({ default: (await import('./fields')).GridSelect })),
    number: fieldKind('number', async () => ({ default: (await import('./fields')).GridNumber })),
    date: fieldKind({ kind: 'string', format: 'date' }, async () => ({
      default: (await import('./fields')).GridDate,
    })),
    multiSelect: fieldKind({ kind: 'array', item: 'string' }, async () => ({
      default: (await import('./fields')).GridTags,
    })),
    frame: async () => ({ default: (await import('./fields')).GridFrame }),
  },
  wrap: 'frame',
  vendors: [valibotVendor()],
});
`;export{e as default};