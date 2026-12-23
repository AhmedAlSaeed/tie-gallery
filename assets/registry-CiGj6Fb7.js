var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';

export const [tie, QueueForm] = tieRegistry({
  fields: {
    text: fields.text,
    number: fields.number,
    bare: async () => (await import('./fields')).QueueBare,
    group: async () => (await import('./fields')).QueueGroup,
    list: fieldKind('array', async () => (await import('./fields')).QueueShows),
    seasons: fieldKind('array', async () => (await import('./fields')).QueueSeasons),
    episodes: fieldKind('array', async () => (await import('./fields')).QueueEpisodes),
    search: fieldKind('string', async () => (await import('./fields')).QueueSearch),
    filter: fieldKind('string', async () => (await import('./fields')).QueueFilter),
    episode: fieldKind('boolean', async () => (await import('./fields')).QueueEpisode),
  },
  wrap: 'bare',
  vendors: [zodVendor],
});
`;export{e as default};