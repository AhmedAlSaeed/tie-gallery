var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, CinemaForm] = tieRegistry({
  wrap: 'snack',
  fields: {
    snack: async () => (await import('./fields')).CinemaSnack,
    group: async () => (await import('./fields')).CinemaGroup,
    marquee: fieldKind('string', async () => (await import('./fields')).CinemaMarquee),
    seats: fieldKind(
      { kind: 'array', item: 'string' },
      async () => (await import('./fields')).CinemaSeats,
    ),
    stepper: fieldKind('number', async () => (await import('./fields')).CinemaStepper),
    counter: async () => (await import('./fields')).CinemaCounter,
  },
  vendors: [zodVendor],
});
`;export{e as default};