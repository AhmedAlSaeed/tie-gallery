var e=`import type { Entry } from './data';
import { showOf } from './data';

export const FILTERS = ['All', 'Unfinished', 'Complete'] as const;

export const episodesOf = (entry: Pick<Entry, 'seasons'>) =>
  entry.seasons.flatMap((season, seasonAt) =>
    season.episodes.map((episode, episodeAt) => ({
      ...episode,
      code: \`S\${seasonAt + 1} E\${episodeAt + 1}\`,
      path: \`seasons.\${seasonAt}.episodes.\${episodeAt}.seen\` as const,
    })),
  );

export const seenIn = (entry: Pick<Entry, 'seasons'>): number =>
  episodesOf(entry).filter((episode) => episode.seen).length;

export const nextUp = (entry: Pick<Entry, 'seasons'>) =>
  episodesOf(entry).find((episode) => !episode.seen);

export const isComplete = (entry: Pick<Entry, 'seasons'>): boolean => {
  const episodes = episodesOf(entry);
  return episodes.length > 0 && episodes.every((episode) => episode.seen);
};

export const matches = (entry: Entry, search: string, filter: string): boolean =>
  showOf(entry.scene).title.toLowerCase().includes(search.trim().toLowerCase()) &&
  (filter === 'All' || (filter === 'Complete') === isComplete(entry));

export const timeLeft = (entry: Pick<Entry, 'seasons'>): string => {
  const minutes = episodesOf(entry).reduce((sum, one) => sum + (one.seen ? 0 : one.minutes), 0);
  const hours = Math.floor(minutes / 60);
  return minutes === 0
    ? 'All watched'
    : hours === 0
      ? \`\${minutes} min left\`
      : \`\${hours} h \${minutes % 60} min left\`;
};
`;export{e as default};