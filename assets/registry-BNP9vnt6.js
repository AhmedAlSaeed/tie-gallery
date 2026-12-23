var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, SupperForm] = tieRegistry({
  wrap: 'plain',
  fields: {
    plain: async () => ({ default: (await import('./fields')).SupperPlain }),
    list: fieldKind('array', async () => ({ default: (await import('./bowls')).Bowls })),
    method: fieldKind('array', async () => ({ default: (await import('./method')).Method })),
    amount: fieldKind('number', async () => ({ default: (await import('./fields')).Amount })),
    plates: fieldKind('number', async () => ({ default: (await import('./plates')).Plates })),
    words: fieldKind('string', async () => ({ default: (await import('./fields')).Words })),
    stretch: fieldKind('number', async () => ({ default: (await import('./fields')).Stretch })),
  },
  vendors: [zodVendor],
});
`;export{e as default};