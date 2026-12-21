var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, OrbitForm] = tieRegistry({
  fields: {
    text: fieldKind('string', async () => ({ default: (await import('./fields')).OrbitText })),
    date: fieldKind({ kind: 'string', format: 'date' }, async () => ({
      default: (await import('./fields')).OrbitDate,
    })),
    seats: fieldKind('number', async () => ({ default: (await import('./fields')).OrbitSeats })),
    destination: fieldKind('string', async () => ({
      default: (await import('./fields')).OrbitDestination,
    })),
    cabin: fieldKind('string', async () => ({ default: (await import('./fields')).OrbitCabin })),
  },
  nodes: {
    row: async () => ({ default: (await import('./nodes')).OrbitRow }),
  },
  vendors: [valibotVendor()],
});
`;export{e as default};