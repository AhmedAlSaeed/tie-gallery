var e=`/** @jsxImportSource @solidjs/web */
import { flush, For } from 'solid-js';
import { assume } from '@tiekit/core';
import {
  createPrimitive,
  FieldControl,
  FieldLabel,
  FieldWrapper,
  inject,
  ROW,
  type TieGroupExtras,
  type TieListExtras,
  type WrapOf,
} from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { checkbox, choice, text } from '@tiekit/form/primitives';
import { createReorder, glide } from '../shared/reorder';
import { showOf, type Entry } from './data';
import { episodesOf, isComplete } from './logic';
import { Still } from './scenes';
import { STAGE } from './stage';

type Named = { readonly label?: string; readonly placeholder?: string };
type Counted = Entry & { readonly watched: number };
type Listed = FieldOf<readonly unknown[], Named> & TieListExtras;

export const QueueBare = defineField((f: WrapOf) => (
  <FieldWrapper class={\`reel-field reel-field-\${f.field.path}\`}>
    <FieldLabel class="reel-hidden" />
    <FieldControl />
  </FieldWrapper>
));

export const QueueGroup = defineField((f: FieldOf<object> & TieGroupExtras) => <>{f.children}</>, {
  wrap: 'none',
});

export const QueueSearch = defineField((f: FieldOf<string, Named>) => {
  const api = createPrimitive(text, f);
  return (
    <span class="reel-search">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10.5 4A6.5 6.5 0 1 0 10.5 17A6.5 6.5 0 1 0 10.5 4ZM15.4 15.4L21 21" />
      </svg>
      <input {...api.inputProps()} type="search" autocomplete="off" spellcheck={false} />
    </span>
  );
});

export const QueueFilter = defineField(
  (
    f: FieldOf<
      string,
      Named & { readonly options?: readonly { readonly value: string; readonly label: string }[] }
    >,
  ) => {
    const api = createPrimitive(choice, f);
    return (
      <div {...api.listProps()} class="reel-filter">
        <For each={api.options()} keyed={false}>
          {(option) => (
            <label>
              <input {...api.radioProps(option().value)} />
              <span>{option().label}</span>
            </label>
          )}
        </For>
      </div>
    );
  },
);

export const QueueEpisode = defineField(
  (f: FieldOf<boolean, Named>) => {
    const api = createPrimitive(checkbox, f);
    const row = inject(ROW)();
    const stage = inject(STAGE)();
    const episode = () => ({
      title: '',
      minutes: 0,
      ...assume<{ title?: string; minutes?: number }>(row.value ?? {}),
    });
    const shot = (): number => Number(f.path.split('.')[3] ?? 0) * 4 + row.index;
    return (
      <label class="reel-tile" data-seen={f.value === true ? 'true' : 'false'}>
        <input
          {...api.inputProps()}
          aria-label={\`Watched episode \${row.index + 1}, \${episode().title}, \${episode().minutes} minutes\`}
        />
        <span class="reel-frame" aria-hidden="true">
          <Still scene={stage.scene()} shot={shot()} />
          <svg class="reel-tick" viewBox="0 0 24 24">
            <path pathLength="1" d="M4 13L10 19L21 5" />
          </svg>
        </span>
        <span class="reel-name" aria-hidden="true">
          <b>{row.index + 1}</b> {episode().title}
        </span>
      </label>
    );
  },
  { wrap: 'none' },
);

export const QueueShows = defineField(
  (f: Listed) => {
    const stage = inject(STAGE)();
    let strip: HTMLDivElement | undefined;
    const entry = (index: number): Counted | undefined =>
      assume<readonly Counted[]>(f.value ?? [])[index];
    const shown = () => stage.visible().flatMap((index) => f.items[index] ?? []);
    const move = (from: number, to: number): void => {
      const source = stage.visible()[from];
      const target = stage.visible()[to];
      if (source !== undefined && target !== undefined) f.move(source, target);
    };
    const order = createReorder({
      axis: 'x',
      item: '.reel-poster',
      count: () => stage.visible().length,
      move,
    });
    const slide = (from: number, to: number): void => {
      if (from === to || strip === undefined) return;
      glide(strip.querySelectorAll<HTMLElement>('.reel-poster'), () => move(from, to));
    };
    return (
      <>
        <div class="reel-episodes" data-tie-list={f.path}>
          <For each={f.items.filter((item) => item.index === stage.hero())}>
            {(item) => item.node}
          </For>
        </div>
        <div
          class="reel-strip"
          role="group"
          aria-label="Your queue"
          ref={(element) => (strip = element)}
          data-dragging={order.active() ? 'true' : 'false'}
        >
          <For each={shown()}>
            {(item, at) => {
              const show = () => showOf(entry(item.index)?.scene ?? '');
              const seasons = () => entry(item.index) ?? { seasons: [], watched: 0 };
              const total = () => episodesOf(seasons()).length;
              return (
                <button
                  type="button"
                  class="reel-poster"
                  data-tie-row={item.key}
                  data-scene={entry(item.index)?.scene}
                  data-held={order.held(at()) ? 'true' : 'false'}
                  data-complete={isComplete(seasons()) ? 'true' : 'false'}
                  aria-current={item.index === stage.hero() ? 'true' : undefined}
                  aria-label={\`\${show().title}, number \${item.index + 1}, \${seasons().watched} of \${total()} watched. Press to play it first, or use the left and right arrows to move it\`}
                  style={{
                    '--shift': \`\${order.shiftOf(at())}px\`,
                    '--done': String(seasons().watched / Math.max(1, total())),
                  }}
                  onPointerDown={(event) => order.start(event, at())}
                  onClick={() => {
                    if (!order.wasDrag()) slide(at(), 0);
                  }}
                  onKeyDown={(event) => {
                    const step =
                      event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
                    const to = at() + step;
                    if (step === 0 || to < 0 || to >= stage.visible().length) return;
                    event.preventDefault();
                    const poster = event.currentTarget;
                    slide(at(), to);
                    flush();
                    poster.focus({ preventScroll: true });
                  }}
                >
                  <Still scene={entry(item.index)?.scene ?? 'salt'} />
                  <span class="reel-place">{item.index + 1}</span>
                  <span class="reel-lockup" data-scene={entry(item.index)?.scene}>
                    {show().title}
                  </span>
                  <i class="reel-bar" />
                </button>
              );
            }}
          </For>
        </div>
      </>
    );
  },
  { wrap: 'none' },
);

export const QueueSeasons = defineField(
  (f: Listed) => (
    <div class="reel-row" data-tie-list={f.path}>
      <For each={f.items}>
        {(item) => (
          <div
            class="reel-season"
            data-tie-row={item.key}
            role="group"
            aria-label={assume<Entry['seasons']>(f.value ?? [])[item.index]?.name}
            style={{
              '--count': String(
                assume<Entry['seasons']>(f.value ?? [])[item.index]?.episodes.length ?? 1,
              ),
            }}
          >
            <span class="reel-season-name" aria-hidden="true">
              {assume<Entry['seasons']>(f.value ?? [])[item.index]?.name}
            </span>
            {item.node}
          </div>
        )}
      </For>
    </div>
  ),
  { wrap: 'none' },
);

export const QueueEpisodes = defineField(
  (f: Listed) => (
    <div class="reel-tiles" data-tie-list={f.path}>
      <For each={f.items}>{(item) => item.node}</For>
    </div>
  ),
  { wrap: 'none' },
);
`;export{e as default};