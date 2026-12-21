var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, SynthForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => ({ default: (await import('./fields')).SynthFrame }),
    inline: async () => ({ default: (await import('./fields')).SynthFieldset }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).SynthName })),
    shape: fieldKind('string', async () => ({ default: (await import('./fields')).SynthShape })),
    level: fieldKind('number', async () => ({ default: (await import('./fields')).SynthLevel })),
    overdrive: fieldKind('boolean', async () => ({
      default: (await import('./fields')).SynthOverdrive,
    })),

    sliders: async () => ({ default: (await import('./nodes')).SynthSliders }),
  },
  typeDefaults: { level: { min: 0, max: 100, step: 1 } },
  vendors: [zodVendor],
});
`;export{e as default};