var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, For, onCleanup, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { createTieForm, injectForm } from '@tiekit/form-solid';
import { hashLocation, urlSync } from '@tiekit/form/url';
import styles from './Grid.css?inline';
import { GRID_ROWS, STATUS_LABELS, TAG_LABELS } from './Grid/data';
import {
  activeFilterCount,
  GRID_DEFAULTS,
  gridDefinition,
  visibleRows,
  type Filters,
  type Sort,
} from './Grid/logic';
import { gridConfig, GridForm } from './Grid/registry';

await gridConfig.preload(gridDefinition);

export default function Grid(): JSX.Element {
  const form = createTieForm(gridDefinition);
  const live = injectForm(form);

  const sync = urlSync(form, {
    fields: {
      'filters.q': { param: 'q' },
      'filters.status': { param: 'status' },
      'filters.tags': { param: 'tag' },
      'filters.from': { param: 'from' },
      'filters.to': { param: 'to' },
      'filters.min': { param: 'min' },
      'filters.max': { param: 'max' },
      'sort.by': { param: 'sort' },
      'sort.dir': { param: 'dir' },
      'page.size': { param: 'size' },
      'page.index': { param: 'page' },
    },
    history: 'push',
    location: hashLocation(),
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
  const pageSize = (): number => live.value.page.size() ?? GRID_DEFAULTS.page.size;
  const sorted = createMemo(() => visibleRows(GRID_ROWS, filters(), sort()));
  const totalPages = createMemo(() => Math.max(1, Math.ceil(sorted().length / pageSize())));
  const page = (): number => Math.min(Math.max(0, live.value.page.index() ?? 0), totalPages() - 1);
  const pageRows = createMemo(() =>
    sorted().slice(page() * pageSize(), page() * pageSize() + pageSize()),
  );
  const active = (): number => activeFilterCount(filters());
  const startRow = (): number => (sorted().length === 0 ? 0 : page() * pageSize() + 1);
  const endRow = (): number => Math.min(sorted().length, (page() + 1) * pageSize());

  const reset = (): void => {
    form.reset();
  };

  return (
    <section data-showcase="grid" class="grid-stage" aria-labelledby="grid-title">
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

      <GridForm form={form} idPrefix="grid" class="grid-filters">
        <button class="grid-reset" type="button" onClick={reset}>
          Reset filters
        </button>
      </GridForm>

      <div class="grid-table-wrap" role="region" aria-label="Project results" tabindex="0">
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
        <p role="status">
          Showing <strong>{startRow()}</strong>–<strong>{endRow()}</strong> of{' '}
          <strong>{sorted().length}</strong>
        </p>
        <nav class="grid-pager" aria-label="Project pages">
          <button
            type="button"
            disabled={page() === 0}
            onClick={() => form.set('page.index', Math.max(0, page() - 1))}
          >
            Previous
          </button>
          <span>
            Page {page() + 1} / {totalPages()}
          </span>
          <button
            type="button"
            disabled={page() >= totalPages() - 1}
            onClick={() => form.set('page.index', page() + 1)}
          >
            Next
          </button>
        </nav>
      </footer>
    </section>
  );
}
`;export{e as default};