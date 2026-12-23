var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, OrbitForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => (await import('./fields')).OrbitFrame,
    inline: async () => (await import('./fields')).OrbitFieldset,
    text: fieldKind('string', async () => (await import('./fields')).OrbitText),
    date: fieldKind(
      { kind: 'string', format: 'date' },
      async () => (await import('./fields')).OrbitDate,
    ),
    seats: fieldKind('number', async () => (await import('./fields')).OrbitSeats),
    destination: fieldKind('string', async () => (await import('./fields')).OrbitDestination),
    cabin: fieldKind('string', async () => (await import('./fields')).OrbitCabin),

    row: async () => (await import('./nodes')).OrbitRow,
  },
  vendors: [valibotVendor()],
});
`;export{e as default};