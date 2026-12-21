var e=`export const STATUS_IDS = ['open', 'review', 'paused', 'archived'] as const;
export type GridStatus = (typeof STATUS_IDS)[number];

export const TAG_IDS = ['design', 'eng', 'ops', 'research'] as const;
export type GridTag = (typeof TAG_IDS)[number];

export const COLUMN_IDS = ['name', 'status', 'score', 'updated'] as const;
export type GridColumn = (typeof COLUMN_IDS)[number];

export const DIRECTIONS = ['asc', 'desc'] as const;
export type GridDirection = (typeof DIRECTIONS)[number];

export interface GridRow {
  readonly id: string;
  readonly name: string;
  readonly owner: string;
  readonly status: GridStatus;
  readonly tags: readonly GridTag[];
  readonly score: number;
  readonly updated: string;
  readonly note: string;
}

export const STATUS_LABELS: Readonly<Record<GridStatus, string>> = {
  open: 'Open',
  review: 'In review',
  paused: 'Paused',
  archived: 'Archived',
};

export const TAG_LABELS: Readonly<Record<GridTag, string>> = {
  design: 'Design',
  eng: 'Engineering',
  ops: 'Operations',
  research: 'Research',
};

export const COLUMN_LABELS: Readonly<Record<GridColumn, string>> = {
  name: 'Project',
  status: 'Status',
  score: 'Score',
  updated: 'Updated',
};

export const GRID_ROWS: readonly GridRow[] = [
  {
    id: 'atlas',
    name: 'Atlas index',
    owner: 'Mina Voss',
    status: 'open',
    tags: ['design', 'eng'],
    score: 92,
    updated: '2026-11-18',
    note: 'Search-first catalogue with shared facets.',
  },
  {
    id: 'beacon',
    name: 'Beacon alerts',
    owner: 'Owen Park',
    status: 'review',
    tags: ['eng', 'ops'],
    score: 78,
    updated: '2026-10-02',
    note: 'Route field incidents to the on-call rota.',
  },
  {
    id: 'cobalt',
    name: 'Cobalt billing',
    owner: 'Lena Ortiz',
    status: 'open',
    tags: ['eng'],
    score: 86,
    updated: '2026-12-01',
    note: 'Usage ledger with invoice previews.',
  },
  {
    id: 'drift',
    name: 'Drift survey',
    owner: 'Iris Chen',
    status: 'paused',
    tags: ['research', 'design'],
    score: 64,
    updated: '2026-08-21',
    note: 'Quarterly panel for onboarding friction.',
  },
  {
    id: 'ember',
    name: 'Ember palette',
    owner: 'Theo Vale',
    status: 'open',
    tags: ['design'],
    score: 71,
    updated: '2026-09-14',
    note: 'Warm semantic tokens for marketing pages.',
  },
  {
    id: 'fern',
    name: 'Fern intake',
    owner: 'Sana Iqbal',
    status: 'archived',
    tags: ['ops'],
    score: 43,
    updated: '2026-03-09',
    note: 'Legacy request triage board.',
  },
  {
    id: 'grove',
    name: 'Grove permissions',
    owner: 'Nils Berg',
    status: 'review',
    tags: ['eng', 'design'],
    score: 88,
    updated: '2026-11-05',
    note: 'Role editor with inherited scopes.',
  },
  {
    id: 'harbor',
    name: 'Harbor exports',
    owner: 'Mina Voss',
    status: 'open',
    tags: ['eng', 'ops'],
    score: 74,
    updated: '2026-07-27',
    note: 'Scheduled CSV and Parquet exports.',
  },
  {
    id: 'indigo',
    name: 'Indigo charts',
    owner: 'Lena Ortiz',
    status: 'paused',
    tags: ['design', 'research'],
    score: 58,
    updated: '2026-05-16',
    note: 'Chart primitives for finance reports.',
  },
  {
    id: 'juniper',
    name: 'Juniper search',
    owner: 'Owen Park',
    status: 'open',
    tags: ['eng', 'research'],
    score: 95,
    updated: '2026-12-12',
    note: 'Ranking experiments for document finder.',
  },
  {
    id: 'kestrel',
    name: 'Kestrel audit',
    owner: 'Iris Chen',
    status: 'review',
    tags: ['ops', 'eng'],
    score: 67,
    updated: '2026-06-30',
    note: 'Immutable event trail for admins.',
  },
  {
    id: 'lumen',
    name: 'Lumen editor',
    owner: 'Theo Vale',
    status: 'open',
    tags: ['design'],
    score: 82,
    updated: '2026-10-19',
    note: 'Block editor with keyboard-first commands.',
  },
  {
    id: 'meadow',
    name: 'Meadow notes',
    owner: 'Sana Iqbal',
    status: 'archived',
    tags: ['research'],
    score: 39,
    updated: '2026-02-11',
    note: 'Interview repository from the pilot.',
  },
  {
    id: 'northstar',
    name: 'Northstar metrics',
    owner: 'Nils Berg',
    status: 'open',
    tags: ['eng', 'ops'],
    score: 90,
    updated: '2026-11-29',
    note: 'Goal tree with rolling weekly rollups.',
  },
  {
    id: 'opal',
    name: 'Opal checkout',
    owner: 'Mina Voss',
    status: 'review',
    tags: ['design', 'eng'],
    score: 76,
    updated: '2026-09-03',
    note: 'One-page payment sheet with saved cards.',
  },
  {
    id: 'pine',
    name: 'Pine inventory',
    owner: 'Owen Park',
    status: 'paused',
    tags: ['ops'],
    score: 52,
    updated: '2026-04-18',
    note: 'Stock counts with bin transfers.',
  },
  {
    id: 'quartz',
    name: 'Quartz auth',
    owner: 'Lena Ortiz',
    status: 'open',
    tags: ['eng'],
    score: 89,
    updated: '2026-12-08',
    note: 'Passkeys and session policy controls.',
  },
  {
    id: 'river',
    name: 'River timeline',
    owner: 'Iris Chen',
    status: 'review',
    tags: ['design', 'research'],
    score: 69,
    updated: '2026-08-05',
    note: 'Activity feed with grouped anomalies.',
  },
  {
    id: 'sable',
    name: 'Sable docs',
    owner: 'Theo Vale',
    status: 'open',
    tags: ['design', 'research'],
    score: 84,
    updated: '2026-10-25',
    note: 'Versioned handbook with inline examples.',
  },
  {
    id: 'tide',
    name: 'Tide notifications',
    owner: 'Sana Iqbal',
    status: 'paused',
    tags: ['eng', 'ops'],
    score: 61,
    updated: '2026-06-12',
    note: 'Digest preferences per workspace.',
  },
  {
    id: 'umber',
    name: 'Umber themes',
    owner: 'Nils Berg',
    status: 'archived',
    tags: ['design'],
    score: 47,
    updated: '2026-01-28',
    note: 'Early theme switcher prototype.',
  },
  {
    id: 'violet',
    name: 'Violet surveys',
    owner: 'Mina Voss',
    status: 'open',
    tags: ['research', 'eng'],
    score: 81,
    updated: '2026-11-11',
    note: 'Branching questionnaire builder.',
  },
  {
    id: 'willow',
    name: 'Willow onboarding',
    owner: 'Lena Ortiz',
    status: 'review',
    tags: ['design', 'ops'],
    score: 73,
    updated: '2026-07-08',
    note: 'Checklist flow tailored to workspace size.',
  },
  {
    id: 'zenith',
    name: 'Zenith dashboard',
    owner: 'Owen Park',
    status: 'open',
    tags: ['eng', 'design'],
    score: 97,
    updated: '2026-12-15',
    note: 'Composable widgets with URL state.',
  },
];
`;export{e as default};