var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, SynthForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => (await import('./fields')).SynthFrame,
    inline: async () => (await import('./fields')).SynthFieldset,
    text: fieldKind('string', async () => (await import('./fields')).SynthName),
    shape: fieldKind('string', async () => (await import('./fields')).SynthShape),
    level: fieldKind('number', async () => (await import('./fields')).SynthLevel),
    overdrive: fieldKind('boolean', async () => (await import('./fields')).SynthOverdrive),

    sliders: async () => (await import('./nodes')).SynthSliders,
  },
  typeDefaults: { level: { min: 0, max: 100, step: 1 } },
  vendors: [zodVendor],
});
`;export{e as default};