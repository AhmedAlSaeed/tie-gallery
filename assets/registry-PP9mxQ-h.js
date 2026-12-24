var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';

export const [tie, SpeakeasyForm] = tieRegistry({
  wrap: 'line',
  fields: {
    line: async () => (await import('./fields')).Line,
    card: async () => (await import('./fields')).Card,
    word: fieldKind('string', async () => (await import('./fields')).Word),
    text: fieldKind('string', async () => (await import('./fields')).Pen),
    hats: fieldKind('number', async () => (await import('./fields')).Hats),
  },
  messages: {
    required: 'He is waiting for this.',
    'could-not-verify': 'The train took that. Say it again.',
  },
  vendors: [zodVendor],
});
`;export{e as default};