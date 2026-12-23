var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { GLASS, JAR } from './data';

export const [tie, BlendForm] = tieRegistry({
  wrap: 'plain',
  fields: {
    plain: async () => ({ default: (await import('./fields')).BlendPlain }),
    poster: fieldKind('string', async () => ({ default: (await import('./fields')).BlendPoster })),
    pulp: fieldKind('number', async () => ({ default: (await import('./fields')).BlendPulp })),

    blender: async () => ({ default: (await import('./nodes')).Blender }),
  },
  typeDefaults: { pulp: { step: 10, max: Math.min(JAR, GLASS * 2) } },
  vendors: [zodVendor],
});
`;export{e as default};