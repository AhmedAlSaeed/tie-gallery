var e=`import * as v from 'valibot';
import {
  COLUMN_IDS,
  DIRECTIONS,
  STATUS_IDS,
  TAG_IDS,
  type GridColumn,
  type GridDirection,
  type GridRow,
  type GridTag,
} from './data';
import { tie } from './registry';

export const STATUS_FILTERS = ['all', ...STATUS_IDS] as const;
export type StatusFilter = (typeof STATUS_FILTERS)[number];

export const gridSchema = v.object({
  filters: v.object({
    q: v.string(),
    status: v.picklist(STATUS_FILTERS),
    tags: v.array(v.picklist(TAG_IDS)),
    from: v.pipe(v.string(), v.isoDate()),
    to: v.pipe(v.string(), v.isoDate()),
    min: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
    max: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
  }),
  sort: v.object({
    by: v.picklist(COLUMN_IDS),
    dir: v.picklist(DIRECTIONS),
  }),
  page: v.object({
    size: v.pipe(v.number(), v.minValue(3), v.maxValue(24)),
    index: v.pipe(v.number(), v.minValue(0)),
  }),
});

export const GRID_DEFAULTS = {
  filters: {
    q: '',
    status: 'all' as StatusFilter,
    tags: [] as GridTag[],
    from: '2026-01-01',
    to: '2026-12-31',
    min: 0,
    max: 100,
  },
  sort: { by: 'updated' as GridColumn, dir: 'desc' as GridDirection },
  page: { size: 6, index: 0 },
};

export const gridDefinition = tie
  .schema(gridSchema)
  .field({
    'filters.q': {
      type: 'text',
      updateOn: { debounceMs: 250 },
      props: { label: 'Search', placeholder: 'Project, owner or note' },
    },
    'filters.status': { type: 'select', props: { label: 'Status' } },
    'filters.tags': { type: 'multiSelect', props: { label: 'Tags' } },
    'filters.from': { type: 'date', props: { label: 'Updated from' } },
    'filters.to': { type: 'date', props: { label: 'Updated to' } },
    'filters.min': { type: 'number', props: { label: 'Minimum score' } },
    'filters.max': { type: 'number', props: { label: 'Maximum score' } },
    'sort.by': { type: 'select', props: { label: 'Sort' } },
    'sort.dir': { type: 'select', props: { label: 'Sort direction' } },
    'page.size': { type: 'number', props: { label: 'Page size' } },
    'page.index': { type: 'number' },
  })
  .fields([
    'filters.q',
    'filters.status',
    'filters.from',
    'filters.to',
    'filters.min',
    'filters.max',
    'sort.by',
    'sort.dir',
    'page.size',
    'filters.tags',
    { key: 'page.index', hidden: true },
  ])
  .defaults(GRID_DEFAULTS)
  .onEdit('filters', (_, { set }) => {
    set('page.index', 0);
  })
  .build();

export interface Filters {
  readonly q?: string | undefined;
  readonly status?: StatusFilter | undefined;
  readonly tags?: readonly GridTag[] | undefined;
  readonly from?: string | undefined;
  readonly to?: string | undefined;
  readonly min?: number | undefined;
  readonly max?: number | undefined;
}

export interface Sort {
  readonly by: GridColumn;
  readonly dir: GridDirection;
}

export function toggleTag(selected: readonly GridTag[], tag: GridTag): GridTag[] {
  return selected.includes(tag) ? selected.filter((entry) => entry !== tag) : [...selected, tag];
}

export function visibleRows(
  rows: readonly GridRow[],
  filters: Filters,
  sort: Sort,
): readonly GridRow[] {
  const query = (filters.q ?? '').trim().toLowerCase();
  const status = filters.status ?? 'all';
  const tags = filters.tags ?? [];
  const from = filters.from ?? '0000-00-00';
  const to = filters.to ?? '9999-99-99';
  const min = filters.min ?? 0;
  const max = filters.max ?? 100;
  const kept = rows.filter((row) => {
    if (status !== 'all' && row.status !== status) return false;
    if (tags.length > 0 && !tags.some((tag) => row.tags.includes(tag))) return false;
    if (row.updated < from || row.updated > to) return false;
    if (row.score < min || row.score > max) return false;
    if (query === '') return true;
    return (
      row.name.toLowerCase().includes(query) ||
      row.owner.toLowerCase().includes(query) ||
      row.note.toLowerCase().includes(query)
    );
  });
  const factor = sort.dir === 'asc' ? 1 : -1;
  return [...kept].sort((left, right) => {
    if (sort.by === 'score') return (left.score - right.score) * factor;
    if (sort.by === 'updated') return left.updated.localeCompare(right.updated) * factor;
    if (sort.by === 'status') return left.status.localeCompare(right.status) * factor;
    return left.name.localeCompare(right.name) * factor;
  });
}

export function activeFilterCount(filters: Filters): number {
  let count = 0;
  if ((filters.q ?? '').trim() !== '') count += 1;
  if ((filters.status ?? 'all') !== 'all') count += 1;
  if ((filters.tags ?? []).length > 0) count += 1;
  if ((filters.from ?? '2026-01-01') !== '2026-01-01') count += 1;
  if ((filters.to ?? '2026-12-31') !== '2026-12-31') count += 1;
  if ((filters.min ?? 0) !== 0) count += 1;
  if ((filters.max ?? 100) !== 100) count += 1;
  return count;
}
`;export{e as default};