var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';

export const [tie, DeckForm] = tieRegistry({
  fields: {
    number: fields.number,
    frame: async () => (await import('./fields')).DeckFrame,
    group: async () => (await import('./fields')).DeckGroup,
    front: async () => (await import('./fields')).DeckFront,
    back: async () => (await import('./fields')).DeckBack,
    list: fieldKind('array', async () => (await import('./fields')).DeckCards),
    choices: fieldKind('array', async () => (await import('./fields')).DeckChoices),
    steps: fieldKind('array', async () => (await import('./fields')).DeckSteps),
    tabs: fieldKind('string', async () => (await import('./fields')).DeckTabs),
    prompt: fieldKind('string', async () => (await import('./fields')).DeckPrompt),
    text: fieldKind('string', async () => (await import('./fields')).DeckText),
    stars: fieldKind('number', async () => (await import('./fields')).DeckStars),
    right: fieldKind('boolean', async () => (await import('./fields')).DeckRight),
    halves: fieldKind('boolean', async () => (await import('./fields')).DeckHalves),
    reply: fieldKind(
      { kind: 'array', item: 'string' },
      async () => (await import('./reply')).DeckReply,
    ),
  },
  wrap: 'frame',
  vendors: [zodVendor],
});
`;export{e as default};