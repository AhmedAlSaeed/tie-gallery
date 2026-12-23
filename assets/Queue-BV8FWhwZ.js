var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createMemo, createSignal, For, onCleanup, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { hashLocation, urlSync } from '@tiekit/form/url';
import * as z from 'zod';
import { LINEUP, showOf } from './Queue/data';
import { FILTERS, episodesOf, isComplete, matches, nextUp, seenIn, timeLeft } from './Queue/logic';
import { Backdrop, Credits, Ring } from './Queue/parts';
import { QueueForm, tie } from './Queue/registry';
import { SceneSheet } from './Queue/scenes';
import { STAGE } from './Queue/stage';
import styles from './Queue.css?inline';

const definition = tie
  .schema(
    z.object({
      search: z.string(),
      filter: z.string(),
      shows: z.array(
        z.object({
          scene: z.string(),
          seasons: z.array(
            z.object({
              name: z.string(),
              episodes: z.array(
                z.object({ title: z.string(), minutes: z.number(), seen: z.boolean() }),
              ),
            }),
          ),
        }),
      ),
    }),
  )
  .fields([
    { key: 'search', type: 'search', props: { label: 'Find a show', placeholder: 'Find a show' } },
    {
      key: 'filter',
      type: 'filter',
      props: {
        label: 'Progress',
        options: FILTERS.map((value) => ({ value, label: value })),
      },
    },
    {
      key: 'shows',
      type: 'list',
      props: { label: 'Queue', look: 'shows' },
      fields: [
        { key: 'scene', type: 'text', hidden: true },
        {
          key: 'seasons',
          type: 'list',
          props: { label: 'Seasons', look: 'seasons' },
          fields: [
            { key: 'name', type: 'text', hidden: true },
            {
              key: 'episodes',
              type: 'list',
              props: { label: 'Episodes', look: 'episodes' },
              fields: [
                { key: 'title', type: 'text', hidden: true },
                { key: 'minutes', type: 'number', hidden: true },
                { key: 'seen', type: 'episode', props: { label: 'Watched' } },
              ],
            },
          ],
        },
      ],
    },
  ])
  .defaults({ search: '', filter: 'All', shows: LINEUP })
  .states(({ value: { shows }, computed }) => ({
    finished: {
      value: computed(() =>
        shows()
          .filter(isComplete)
          .map((show) => show.scene)
          .join(' '),
      ),
    },
  }))
  .build();

export default function Queue(): JSX.Element {
  const form = createTieForm(definition);
  const live = injectForm(form);
  const sync = urlSync(form, {
    fields: { search: { param: 'show' }, filter: { param: 'watch' } },
    location: hashLocation(),
  });
  onCleanup(() => sync.dispose());

  const shows = () => live.value.shows();
  const [ending, setEnding] = createSignal<string>();
  const [under, setUnder] = createSignal('salt');
  const visible = createMemo(() =>
    shows().flatMap((entry, index) =>
      matches(entry, live.value.search(), live.value.filter()) ? [index] : [],
    ),
  );
  const hero = createMemo(() => {
    const last = shows().findIndex((entry) => entry.scene === ending());
    return last === -1 ? visible()[0] : last;
  });
  const entry = () => {
    const index = hero();
    return index === undefined ? undefined : shows()[index];
  };
  const scene = createMemo(() => entry()?.scene ?? 'salt');
  form.provide(STAGE.is({ visible, hero, scene }));

  createEffect(scene, (now, before) => {
    if (before !== undefined && before !== now) setUnder(before);
  });
  const finished = (): string => live.value.finished() ?? '';
  createEffect(finished, (now, before) => {
    if (before === undefined || before === now) return;
    const old = before.split(' ');
    const fresh = now.split(' ').find((name) => name !== '' && !old.includes(name));
    if (fresh !== undefined) setEnding(fresh);
  });

  const following = () => shows().find((show) => show.scene !== scene() && !isComplete(show));
  const clear = (): void => {
    form.set('search', '');
    form.set('filter', 'All');
  };
  const goOn = (): void => {
    const next = following();
    const at = hero();
    setEnding(undefined);
    if (next === undefined || at === undefined) return;
    const queue = form.list('shows');
    queue.move(shows().indexOf(next), 0);
    const done = shows().findIndex((show) => show.scene !== next.scene && isComplete(show));
    if (done !== -1) queue.move(done, shows().length - 1);
  };
  const watchNext = (): void => {
    const index = hero();
    const now = entry();
    const next = now === undefined ? undefined : nextUp(now);
    if (index !== undefined && next !== undefined) form.set(\`shows.\${index}.\${next.path}\`, true);
  };
  const startOver = (): void => {
    const index = hero();
    const now = entry();
    if (index === undefined || now === undefined) return;
    for (const episode of episodesOf(now)) form.set(\`shows.\${index}.\${episode.path}\`, false);
  };

  return (
    <section class="reel" data-showcase="queue" aria-label="Your watch queue">
      <style>{styles}</style>
      <SceneSheet />
      <div
        class="reel-stage"
        data-scene={scene()}
        data-ending={ending() === undefined ? 'false' : 'true'}
        data-empty={hero() === undefined ? 'true' : 'false'}
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse') return;
          const box = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - box.x) / box.width - 0.5;
          const y = (event.clientY - box.y) / box.width - 0.35;
          event.currentTarget
            .querySelectorAll<HTMLElement>('.reel-layer')
            .forEach((layer, depth) => {
              layer.style.transform = \`translate3d(\${(x * depth * -9).toFixed(1)}px, \${(y * depth * -5).toFixed(1)}px, 0)\`;
            });
        }}
      >
        <Backdrop scene={scene()} under={under()} />
        <div class="reel-front" inert={ending() !== undefined}>
          <Show
            when={entry()}
            fallback={
              <div class="reel-none" role="status">
                <h3>Nothing on this channel</h3>
                <p>No show in your queue matches that search and filter.</p>
                <button type="button" class="reel-go" onClick={clear}>
                  Show the whole queue
                </button>
              </div>
            }
          >
            {(now) => (
              <div class="reel-copy">
                <For each={[now().scene]}>
                  {(id) => (
                    <div class="reel-title">
                      <p>{showOf(id).kind}</p>
                      <h3 class="reel-lockup" data-scene={id}>
                        {showOf(id).title}
                      </h3>
                      <p>{showOf(id).line}</p>
                    </div>
                  )}
                </For>
                <div class="reel-now">
                  <Ring seen={seenIn(now())} total={episodesOf(now()).length} />
                  <Show
                    when={nextUp(now())}
                    fallback={
                      <>
                        <p>
                          <small>All watched</small>
                          <strong>See you after the credits</strong>
                        </p>
                        <button
                          type="button"
                          class="reel-go"
                          onClick={() => setEnding(now().scene)}
                        >
                          Roll the credits
                        </button>
                        <button type="button" class="reel-quiet" onClick={startOver}>
                          Start over
                        </button>
                      </>
                    }
                  >
                    {(next) => (
                      <>
                        <p>
                          <small>
                            Next up, {next().code} · {timeLeft(now())}
                          </small>
                          <strong>{next().title}</strong>
                        </p>
                        <button type="button" class="reel-go" onClick={watchNext}>
                          Mark watched
                        </button>
                      </>
                    )}
                  </Show>
                </div>
              </div>
            )}
          </Show>
          <QueueForm form={form} idPrefix="queue" layoutStyle="none" class="reel-form" />
        </div>
        <Show when={ending()}>
          {(id) => (
            <Credits
              scene={id()}
              next={following() === undefined ? undefined : showOf(following()?.scene ?? '').title}
              onNext={goOn}
              onClose={() => setEnding(undefined)}
            />
          )}
        </Show>
      </div>
    </section>
  );
}
`;export{e as default};