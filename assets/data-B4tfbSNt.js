var e=`export const USES = [
  { value: 'studio', label: 'Studio' },
  { value: 'office', label: 'Office' },
  { value: 'lounge', label: 'Lounge' },
  { value: 'kitchen', label: 'Kitchen' },
] as const;

export const WALLS = [
  { value: 'plaster', label: 'Lime plaster' },
  { value: 'concrete', label: 'Board concrete' },
  { value: 'timber', label: 'Oak timber' },
  { value: 'brick', label: 'Painted brick' },
] as const;

export const FIELD_INDEX: Readonly<Record<string, string>> = {
  room: 'A',
  width: 'B',
  depth: 'C',
  height: 'D',
  use: 'E',
  wall: 'F',
  notes: 'G',
};

export const PLAN_SLICES = [1, 2, 3, 4] as const;
`;export{e as default};