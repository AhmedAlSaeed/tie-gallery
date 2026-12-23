var e=`import { choices } from '@tiekit/form/checks';

export const USES = [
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

export const PLAN_SLICES = [1, 2, 3, 4] as const;

export const purposes = choices(USES, {
  value: (item) => item.value,
  label: (item) => item.label,
});

export const finishes = choices(WALLS, {
  value: (item) => item.value,
  label: (item) => item.label,
});
`;export{e as default};