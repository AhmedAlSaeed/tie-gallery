var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, LowWaterForm] = tieRegistry({
  wrap: 'line',
  fields: {
    line: async () => (await import('./fields')).Line,
    moons: fieldKind(
      {
        kind: 'object',
        entries: {
          start: { kind: 'string', format: 'date', optional: true },
          end: { kind: 'string', format: 'date', optional: true },
        },
      },
      async () => (await import('./fields')).Moons,
    ),
    text: fieldKind('string', async () => (await import('./fields')).Pen),
    windows: fieldKind('number', async () => (await import('./fields')).Windows),
    flag: fieldKind('boolean', async () => (await import('./fields')).Flag),
    board: async () => (await import('./fields')).Board,
  },
  messages: {
    required: 'The log needs this.',
    'range-incomplete': 'Pick the day you leave, too.',
  },
  vendors: [zodVendor],
});
`;export{e as default};