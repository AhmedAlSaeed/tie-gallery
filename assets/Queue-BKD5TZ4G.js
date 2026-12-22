var e=`/** @jsxImportSource @solidjs/web */
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { tie, TieForm } from './Queue/registry';
import styles from './Queue.css?inline';
import { For, onCleanup } from 'solid-js';
import { urlSync, hashLocation } from '@tiekit/form/url';
const definition = tie
  .fields([
    {
      key: 'search',
      type: 'text',
      props: {
        label: 'Find a show',
        description: 'Filters change the progress summary and are saved in the URL.',
      },
    },
    {
      key: 'filter',
      type: 'radio',
      props: {
        label: 'Progress',
        options: ['All', 'Unfinished', 'Complete'].map((value) => ({ value, label: value })),
      },
    },
    {
      key: 'shows',
      type: 'list',
      props: { label: 'Queue', rowText: 'title' },
      fields: [
        { key: 'title', type: 'text', props: { label: 'Show' } },
        {
          key: 'seasons',
          type: 'list',
          props: { label: 'Seasons' },
          fields: [
            { key: 'season', type: 'text', props: { label: 'Season' } },
            {
              key: 'episodes',
              type: 'list',
              props: { label: 'Episodes', rowText: 'episode' },
              fields: [
                { key: 'episode', type: 'text', props: { label: 'Episode' } },
                { key: 'seen', type: 'checkbox', props: { label: 'Watched' } },
              ],
            },
          ],
        },
      ],
    },
  ])
  .defaults({
    search: '',
    filter: 'All',
    shows: ['Salt Moon', 'Copper Bay'].map((title) => ({
      title,
      seasons: [
        {
          season: 'Season 1',
          episodes: [
            { episode: 'Arrival', seen: true },
            { episode: 'Return', seen: title === 'Copper Bay' },
          ],
        },
      ],
    })),
  })
  .build();
export default function Queue() {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const v = live.value;
  const sync = urlSync(form, {
    fields: { search: { param: 'show' }, filter: { param: 'watch' } },
    location: hashLocation(),
  });
  onCleanup(() => sync.dispose());
  const queue = form.list('shows');
  const promote = (key: string | undefined) => {
    const from = queue.rows().findIndex((row) => row.key === key);
    if (from > 0) queue.move(from, 0);
  };
  const summary = () =>
    v
      .shows()
      ?.map((show, index) => {
        const episodes = show.seasons?.flatMap((s) => s.episodes ?? []) ?? [];
        return {
          key: queue.rows()[index]?.key,
          index,
          title: show.title,
          total: episodes.length,
          done: episodes.filter((e) => e.seen).length,
        };
      })
      .filter((s) => (s.title ?? '').toLowerCase().includes((v.search() ?? '').toLowerCase()))
      .filter(
        (s) =>
          v.filter() === 'All' ||
          (v.filter() === 'Complete') === (s.total > 0 && s.total === s.done),
      );
  return (
    <section class="gp-queue" aria-labelledby="queue-title">
      <style>{styles}</style>
      <header>
        <small>Track watched episodes per show and move a show to the top of your queue.</small>
        <h2 id="queue-title">Aftercredits</h2>
        <For
          each={summary()}
          fallback={
            <p>
              {v.shows()?.length
                ? 'No matching shows. Try another title or progress filter.'
                : 'Add a show to start your queue.'}
            </p>
          }
        >
          {(s) => (
            <div>
              <button type="button" disabled={s.index === 0} onClick={() => promote(s.key)}>
                Move {s.title} to top
              </button>
              <output>
                {s.title || 'Untitled show'} · {s.total ? s.done + '/' + s.total : 'No episodes'}{' '}
                <progress
                  aria-label={'Watched episodes for ' + s.title}
                  value={s.done}
                  max={s.total || 1}
                />
              </output>
            </div>
          )}
        </For>
      </header>
      <TieForm form={form} idPrefix="queue" />
    </section>
  );
}
`;export{e as default};