var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, SupperForm] = tieRegistry({
  wrap: 'plain',
  fields: {
    plain: async () => (await import('./fields')).SupperPlain,
    list: fieldKind('array', async () => (await import('./bowls')).Bowls),
    method: fieldKind('array', async () => (await import('./method')).Method),
    amount: fieldKind('number', async () => (await import('./fields')).Amount),
    plates: fieldKind('number', async () => (await import('./plates')).Plates),
    words: fieldKind('string', async () => (await import('./fields')).Words),
    stretch: fieldKind('number', async () => (await import('./fields')).Stretch),
  },
  vendors: [zodVendor],
});
`;export{e as default};