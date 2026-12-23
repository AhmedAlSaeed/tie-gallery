var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';

export const [tie, DeckForm] = tieRegistry({
  fields: {
    number: fields.number,
    frame: async () => ({ default: (await import('./fields')).DeckFrame }),
    group: async () => ({ default: (await import('./fields')).DeckGroup }),
    front: async () => ({ default: (await import('./fields')).DeckFront }),
    back: async () => ({ default: (await import('./fields')).DeckBack }),
    list: fieldKind('array', async () => ({ default: (await import('./fields')).DeckCards })),
    choices: fieldKind('array', async () => ({ default: (await import('./fields')).DeckChoices })),
    steps: fieldKind('array', async () => ({ default: (await import('./fields')).DeckSteps })),
    tabs: fieldKind('string', async () => ({ default: (await import('./fields')).DeckTabs })),
    prompt: fieldKind('string', async () => ({ default: (await import('./fields')).DeckPrompt })),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).DeckText })),
    stars: fieldKind('number', async () => ({ default: (await import('./fields')).DeckStars })),
    right: fieldKind('boolean', async () => ({ default: (await import('./fields')).DeckRight })),
    halves: fieldKind('boolean', async () => ({ default: (await import('./fields')).DeckHalves })),
    reply: fieldKind({ kind: 'array', item: 'string' }, async () => ({
      default: (await import('./reply')).DeckReply,
    })),
  },
  wrap: 'frame',
  vendors: [zodVendor],
});
`;export{e as default};