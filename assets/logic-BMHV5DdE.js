var e=`import * as v from 'valibot';
import {
  COLUMN_IDS,
  DIRECTIONS,
  STATUS_IDS,
  TAG_IDS,
  type GridColumn,
  type GridDirection,
  type GridRow,
  type GridStatus,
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
  page: { size: 6 },
};

export const gridDefinition = tie.schema(gridSchema).defaults(GRID_DEFAULTS).build();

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

export function statusFilterOf(value: string): StatusFilter {
  return STATUS_FILTERS.find((entry) => entry === value) ?? 'all';
}

export function statusOf(value: string): GridStatus {
  return STATUS_IDS.find((entry) => entry === value) ?? 'open';
}

export function columnOf(value: string): GridColumn {
  return COLUMN_IDS.find((entry) => entry === value) ?? 'updated';
}

export function directionOf(value: string): GridDirection {
  return DIRECTIONS.find((entry) => entry === value) ?? 'desc';
}

export function pageSizeOf(value: string): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 6;
  return Math.min(24, Math.max(3, Math.round(parsed)));
}

export function scoreOf(value: string): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 0;
  return Math.min(100, Math.max(0, Math.round(parsed)));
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