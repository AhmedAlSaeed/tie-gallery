var e=`export type Site = {
  readonly id: string;
  readonly name: string;
  readonly code: string;
  readonly area: string;
  readonly temp: string;
  readonly visibility: string;
};

export const SITES: readonly Site[] = [
  {
    id: 'coral-garden',
    name: 'Coral Garden',
    code: 'CG',
    area: 'North reef',
    temp: '28°C',
    visibility: '22 m',
  },
  {
    id: 'manta-shelf',
    name: 'Manta Shelf',
    code: 'MS',
    area: 'Outer slope',
    temp: '27°C',
    visibility: '18 m',
  },
  {
    id: 'aster-wreck',
    name: 'Aster Wreck',
    code: 'AW',
    area: 'West channel',
    temp: '26°C',
    visibility: '14 m',
  },
  {
    id: 'kelp-cathedral',
    name: 'Kelp Cathedral',
    code: 'KC',
    area: 'Sheltered bay',
    temp: '24°C',
    visibility: '16 m',
  },
];

export const DEPTHS = [
  { value: '12', label: '12 m · Reef crest' },
  { value: '18', label: '18 m · Coral shelf' },
  { value: '24', label: '24 m · Outer slope' },
  { value: '30', label: '30 m · Deep wall' },
] as const;

export const HABITATS = [
  { id: 'wall', label: 'Coral wall' },
  { id: 'meadow', label: 'Seagrass meadow' },
  { id: 'wreck', label: 'Wreck outline' },
] as const;

export const FIELD_TAGS: Readonly<Record<string, string>> = {
  site: 'SITE',
  depth: 'DEPTH',
  habitat: 'HABITAT',
  buddy: 'BUDDY',
  diver: 'DIVER',
  email: 'EMAIL',
  notes: 'NOTE',
};

export const GAUGE_TICKS = [0, 10, 20, 30, 40] as const;

export const GAUGE_STOPS = [
  { key: 'descent', name: 'Descent', title: 'Descent', depth: 4 },
  { key: 'survey', name: 'Survey', title: 'Survey', depth: 18 },
  { key: 'log', name: 'Log', title: 'Log entry', depth: 32 },
] as const;

export const DIVE_SPOTS = [
  [448, 76],
  [346, 160],
  [232, 234],
] as const;
`;export{e as default};