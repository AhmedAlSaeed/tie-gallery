var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, SignalForm] = tieRegistry({
  fields: {
    callsign: fieldKind('string', async () => ({
      default: (await import('./fields')).SignalCallsign,
    })),
    textarea: fieldKind('string', async () => ({
      default: (await import('./fields')).SignalPayload,
    })),
    select: fieldKind('string', async () => ({ default: (await import('./fields')).SignalBand })),
    slider: fieldKind('number', async () => ({ default: (await import('./fields')).SignalGain })),
    radio: fieldKind('string', async () => ({
      default: (await import('./fields')).SignalModulation,
    })),
  },
  nodes: {
    row: async () => ({ default: (await import('./nodes')).SignalRow }),
  },
  vendors: [valibotVendor()],
});
`;export{e as default};