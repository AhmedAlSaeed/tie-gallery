var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';

export const [tie, BurstForm] = tieRegistry({
  fields: {
    text: fields.text,
    number: fields.number,
    list: fields.list,
    group: async () => ({ default: (await import('./fields')).BurstGroup }),
    fighter: fieldKind('string', async () => ({
      default: (await import('./fields')).BurstFighter,
    })),
    buttons: fieldKind('string', async () => ({
      default: (await import('./fields')).BurstButtons,
    })),
  },
  wrap: 'group',
  vendors: [zodVendor],
});
`;export{e as default};