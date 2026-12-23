var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, SignalForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => (await import('./fields')).SignalFrame,
    inline: async () => (await import('./fields')).SignalFieldset,
    callsign: fieldKind('string', async () => (await import('./fields')).SignalCallsign),
    textarea: fieldKind('string', async () => (await import('./fields')).SignalPayload),
    select: fieldKind('string', async () => (await import('./fields')).SignalBand),
    slider: fieldKind('number', async () => (await import('./fields')).SignalGain),
    radio: fieldKind('string', async () => (await import('./fields')).SignalModulation),

    row: async () => (await import('./nodes')).SignalRow,
  },
  vendors: [valibotVendor()],
});
`;export{e as default};