var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, DarkroomForm] = tieRegistry({
  wrap: 'bare',
  fields: {
    bare: async () => (await import('./fields')).Bare,
    list: fieldKind('array', async () => (await import('./bench')).Bench),
    sheet: fieldKind('file', async () => (await import('./fields')).Sheet),
    margin: fieldKind('string', async () => (await import('./fields')).Margin),
    title: fieldKind('string', async () => (await import('./fields')).Title),
    lamp: fieldKind('boolean', async () => (await import('./fields')).Lamp),

    slot: async () => (await import('./bench')).Slot,
  },
  vendors: [zodVendor],
});
`;export{e as default};