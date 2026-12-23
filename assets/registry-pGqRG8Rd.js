var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';

export const [tie, CinemaForm] = tieRegistry({
  wrap: 'snack',
  fields: {
    text: fields.text,
    snack: async () => ({ default: (await import('./fields')).CinemaSnack }),
    group: async () => ({ default: (await import('./fields')).CinemaGroup }),
    marquee: fieldKind('string', async () => ({
      default: (await import('./fields')).CinemaMarquee,
    })),
    seats: fieldKind({ kind: 'array', item: 'string' }, async () => ({
      default: (await import('./fields')).CinemaSeats,
    })),
    stepper: fieldKind('number', async () => ({
      default: (await import('./fields')).CinemaStepper,
    })),
    counter: async () => ({ default: (await import('./fields')).CinemaCounter }),
  },
  vendors: [zodVendor],
});
`;export{e as default};