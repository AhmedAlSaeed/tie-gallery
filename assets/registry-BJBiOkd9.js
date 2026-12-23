var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, KiteForm] = tieRegistry({
  wrap: 'bare',
  fields: {
    bare: async () => (await import('./fields')).KiteBare,
    wings: fieldKind('number', async () => (await import('./fields')).KiteWings),
    ribbon: fieldKind('number', async () => (await import('./fields')).KiteRibbon),
    line: fieldKind('string', async () => (await import('./fields')).KiteLine),
    sock: fieldKind('number', async () => (await import('./fields')).KiteSock),

    sky: async () => (await import('./nodes')).KiteSky,
  },
  vendors: [zodVendor],
});
`;export{e as default};