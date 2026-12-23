var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { searchCoats } from './logic';

export const [tie, SpiritForm] = tieRegistry({
  handlers: { searchCoats },
  wrap: 'group',
  fields: {
    group: async () => (await import('./fields')).SpiritGroup,
    line: async () => (await import('./fields')).SpiritLine,
    title: fieldKind('string', async () => (await import('./fields')).SpiritName),
    pick: fieldKind('string', async () => (await import('./fields')).SpiritPick),
    coat: fieldKind('string', async () => (await import('./fields')).SpiritCoat),
    shell: fieldKind('number', async () => (await import('./fields')).SpiritShell),
    spirit: fieldKind('number', async () => (await import('./fields')).SpiritBody),

    card: async () => (await import('./nodes')).SpiritCard,
    dials: async () => (await import('./nodes')).SpiritDials,
  },
  vendors: [zodVendor],
});
`;export{e as default};