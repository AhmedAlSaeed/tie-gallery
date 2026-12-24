var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, CounterpoiseForm] = tieRegistry({
  wrap: 'tag',
  fields: {
    tag: async () => (await import('./fields')).Tag,
    list: async () => (await import('./fields')).Arms,
    tail: async () => (await import('./fields')).Tail,
    card: async () => (await import('./fields')).Card,
    stuff: fieldKind('string', async () => (await import('./fields')).Stuff),
    grams: fieldKind('number', async () => (await import('./fields')).Grams),
    rod: fieldKind('number', async () => (await import('./fields')).Rod),
    text: fieldKind('string', async () => (await import('./fields')).Title),
  },
  messages: { required: 'A mobile needs a name.' },
  vendors: [zodVendor],
});
`;export{e as default};