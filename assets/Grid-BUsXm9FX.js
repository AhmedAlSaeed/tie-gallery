var e=`/** @jsxImportSource @solidjs/web */
import { createEffect, createMemo, createSignal, For, onCleanup, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { urlSync } from '@tiekit/form/url';
import styles from './Grid.css?inline';
import {
  COLUMN_IDS,
  COLUMN_LABELS,
  GRID_ROWS,
  STATUS_IDS,
  STATUS_LABELS,
  TAG_IDS,
  TAG_LABELS,
  type GridTag,
} from './Grid/data';
import {
  activeFilterCount,
  columnOf,
  directionOf,
  GRID_DEFAULTS,
  gridDefinition,
  pageSizeOf,
  scoreOf,
  statusFilterOf,
  toggleTag,
  visibleRows,
  type Filters,
  type Sort,
} from './Grid/logic';
import { hashUrlLocation } from './Grid/url';

export default function Grid(): JSX.Element {
  const form = createTieForm(gridDefinition);
  const live = injectForm(form);
  const [pageIndex, setPageIndex] = createSignal(0);

  const sync = urlSync(form, {
    fields: {
      'filters.q': { param: 'q', debounce: 250, history: 'replace' },
      'filters.status': { param: 'status' },
      'filters.tags': { param: 'tag' },
      'filters.from': { param: 'from' },
      'filters.to': { param: 'to' },
      'filters.min': { param: 'min' },
      'filters.max': { param: 'max' },
      'sort.by': { param: 'sort' },
      'sort.dir': { param: 'dir' },
      'page.size': { param: 'size' },
    },
    history: 'push',
    location: hashUrlLocation(),
  });
  onCleanup(() => sync.dispose());

  const filters = (): Filters => ({
    q: live.value.filters.q() ?? '',
    status: live.value.filters.status() ?? 'all',
    tags: live.value.filters.tags() ?? [],
    from: live.value.filters.from() ?? GRID_DEFAULTS.filters.from,
    to: live.value.filters.to() ?? GRID_DEFAULTS.filters.to,
    min: live.value.filters.min() ?? GRID_DEFAULTS.filters.min,
    max: live.value.filters.max() ?? GRID_DEFAULTS.filters.max,
  });
  const sort = (): Sort => ({
    by: live.value.sort.by() ?? GRID_DEFAULTS.sort.by,
    dir: live.value.sort.dir() ?? GRID_DEFAULTS.sort.dir,
  });
  const pageSize = (): number => {
    const size = live.value.page.size() ?? GRID_DEFAULTS.page.size;
    return Math.min(24, Math.max(3, Math.round(size)));
  };
  const sorted = createMemo(() => visibleRows(GRID_ROWS, filters(), sort()));
  const totalPages = createMemo(() => Math.max(1, Math.ceil(sorted().length / pageSize())));
  const page = (): number => Math.min(pageIndex(), totalPages() - 1);
  const pageRows = createMemo(() =>
    sorted().slice(page() * pageSize(), page() * pageSize() + pageSize()),
  );
  const active = (): number => activeFilterCount(filters());
  const selectedTags = (): readonly GridTag[] => live.value.filters.tags() ?? [];
  const startRow = (): number => (sorted().length === 0 ? 0 : page() * pageSize() + 1);
  const endRow = (): number => Math.min(sorted().length, (page() + 1) * pageSize());

  createEffect(
    () => filters(),
    () => {
      setPageIndex(0);
    },
  );

  const reset = (): void => {
    form.reset();
    sync.flush();
    setPageIndex(0);
  };

  return (
    <section class="grid-stage" aria-labelledby="grid-title">
      <style>{styles}</style>
      <header class="grid-head">
        <div class="grid-head-copy">
          <span class="grid-eyebrow">Pattern 07 · URL sync</span>
          <h2 id="grid-title">Records index</h2>
          <p class="grid-lede">
            Filter, sort and page a live grid. The state lives in the hash query, so reloads, pasted
            links and browser history bring the same view back.
          </p>
          <div class="grid-hash-note">
            <span class="grid-hash-dot" aria-hidden="true" />
            <span>Hash route</span>
            <code>#/grid?status=review&amp;sort=score</code>
          </div>
        </div>
        <dl class="grid-stats">
          <div>
            <dt>Shown</dt>
            <dd>{pageRows().length}</dd>
          </div>
          <div>
            <dt>Matching</dt>
            <dd>{sorted().length}</dd>
          </div>
          <div>
            <dt>Filters</dt>
            <dd>{active()}</dd>
          </div>
        </dl>
      </header>

      <form class="grid-filters" onSubmit={(event) => event.preventDefault()}>
        <div class="grid-field grid-field--search">
          <label for="grid-q">Search</label>
          <div class="grid-search">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m13 13 4 4" />
            </svg>
            <input
              id="grid-q"
              type="search"
              placeholder="Project, owner or note"
              value={live.value.filters.q() ?? ''}
              onInput={(event) => form.set('filters.q', event.currentTarget.value)}
              onBlur={() => sync.flush()}
            />
          </div>
        </div>

        <div class="grid-field grid-field--status">
          <label for="grid-status">Status</label>
          <select
            id="grid-status"
            value={live.value.filters.status() ?? 'all'}
            onChange={(event) =>
              form.set('filters.status', statusFilterOf(event.currentTarget.value))
            }
          >
            <option value="all">All statuses</option>
            <For each={STATUS_IDS}>
              {(status) => <option value={status}>{STATUS_LABELS[status]}</option>}
            </For>
          </select>
        </div>

        <div class="grid-field grid-field--date">
          <label for="grid-from">Updated range</label>
          <div class="grid-pair">
            <input
              id="grid-from"
              type="date"
              aria-label="Updated from"
              value={live.value.filters.from() ?? GRID_DEFAULTS.filters.from}
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value !== '') form.set('filters.from', value);
              }}
            />
            <span aria-hidden="true">→</span>
            <input
              type="date"
              aria-label="Updated to"
              value={live.value.filters.to() ?? GRID_DEFAULTS.filters.to}
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (value !== '') form.set('filters.to', value);
              }}
            />
          </div>
        </div>

        <div class="grid-field grid-field--score">
          <label for="grid-min">Score range</label>
          <div class="grid-pair">
            <input
              id="grid-min"
              type="number"
              min="0"
              max="100"
              aria-label="Minimum score"
              value={live.value.filters.min() ?? GRID_DEFAULTS.filters.min}
              onInput={(event) => form.set('filters.min', scoreOf(event.currentTarget.value))}
            />
            <span aria-hidden="true">–</span>
            <input
              type="number"
              min="0"
              max="100"
              aria-label="Maximum score"
              value={live.value.filters.max() ?? GRID_DEFAULTS.filters.max}
              onInput={(event) => form.set('filters.max', scoreOf(event.currentTarget.value))}
            />
          </div>
        </div>

        <div class="grid-field grid-field--sort">
          <label for="grid-sort">Sort</label>
          <div class="grid-pair">
            <select
              id="grid-sort"
              value={live.value.sort.by() ?? GRID_DEFAULTS.sort.by}
              onChange={(event) => form.set('sort.by', columnOf(event.currentTarget.value))}
            >
              <For each={COLUMN_IDS}>
                {(column) => <option value={column}>{COLUMN_LABELS[column]}</option>}
              </For>
            </select>
            <select
              aria-label="Sort direction"
              value={live.value.sort.dir() ?? GRID_DEFAULTS.sort.dir}
              onChange={(event) => form.set('sort.dir', directionOf(event.currentTarget.value))}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>

        <div class="grid-field grid-field--size">
          <label for="grid-size">Page size</label>
          <input
            id="grid-size"
            type="number"
            min="3"
            max="24"
            step="3"
            value={live.value.page.size() ?? GRID_DEFAULTS.page.size}
            onInput={(event) => form.set('page.size', pageSizeOf(event.currentTarget.value))}
          />
        </div>

        <fieldset class="grid-tags">
          <legend>
            Tags <span>match any</span>
          </legend>
          <div class="grid-tag-list">
            <For each={TAG_IDS}>
              {(tag) => (
                <label
                  class={selectedTags().includes(tag) ? 'grid-tag-chip is-on' : 'grid-tag-chip'}
                >
                  <input
                    type="checkbox"
                    checked={selectedTags().includes(tag)}
                    onChange={() =>
                      form.set('filters.tags', toggleTag(live.value.filters.tags() ?? [], tag))
                    }
                  />
                  <span>{TAG_LABELS[tag]}</span>
                </label>
              )}
            </For>
          </div>
          <button class="grid-reset" type="button" onClick={reset}>
            Reset filters
          </button>
        </fieldset>
      </form>

      <div class="grid-table-wrap">
        <table class="grid-table">
          <caption>Projects matching the current filters</caption>
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th scope="col">Owner</th>
              <th scope="col">Status</th>
              <th scope="col">Tags</th>
              <th scope="col">Score</th>
              <th scope="col">Updated</th>
            </tr>
          </thead>
          <tbody>
            <Show
              when={pageRows().length > 0}
              fallback={
                <tr>
                  <td class="grid-empty" colspan="6">
                    No rows match these filters. Try widening the date range or clearing tags.
                  </td>
                </tr>
              }
            >
              <For each={pageRows()}>
                {(row) => (
                  <tr>
                    <td>
                      <div class="grid-project">
                        <strong>{row.name}</strong>
                        <span>{row.note}</span>
                      </div>
                    </td>
                    <td class="grid-owner">{row.owner}</td>
                    <td>
                      <span class={\`grid-status grid-status--\${row.status}\`}>
                        {STATUS_LABELS[row.status]}
                      </span>
                    </td>
                    <td>
                      <div class="grid-row-tags">
                        <For each={row.tags}>
                          {(tag) => <span class="grid-row-tag">{TAG_LABELS[tag]}</span>}
                        </For>
                      </div>
                    </td>
                    <td>
                      <div class="grid-score">
                        <span>{row.score}</span>
                        <span class="grid-meter" aria-hidden="true">
                          <i style={{ width: \`\${row.score}%\` }} />
                        </span>
                      </div>
                    </td>
                    <td class="grid-updated">
                      <time datetime={row.updated}>{row.updated}</time>
                    </td>
                  </tr>
                )}
              </For>
            </Show>
          </tbody>
        </table>
      </div>

      <footer class="grid-foot">
        <p>
          Showing <strong>{startRow()}</strong>–<strong>{endRow()}</strong> of{' '}
          <strong>{sorted().length}</strong>
        </p>
        <div class="grid-pager">
          <button
            type="button"
            disabled={page() === 0}
            onClick={() => setPageIndex((index) => Math.max(0, index - 1))}
          >
            Previous
          </button>
          <span>
            Page {page() + 1} / {totalPages()}
          </span>
          <button
            type="button"
            disabled={page() >= totalPages() - 1}
            onClick={() => setPageIndex((index) => index + 1)}
          >
            Next
          </button>
        </div>
      </footer>
    </section>
  );
}
`;export{e as default};