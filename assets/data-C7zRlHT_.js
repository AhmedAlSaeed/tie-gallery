var e=`import { choices } from '@tiekit/form/checks';

export const PAPERS = [
  {
    value: 'sugar',
    label: 'Sugar paper',
    note: 'Warm uncoated',
    color: '#f4ecdc',
    shade: '#e8ddc9',
  },
  {
    value: 'newsprint',
    label: 'Newsprint',
    note: 'Recycled tooth',
    color: '#e2d9c2',
    shade: '#cfc4a9',
  },
  {
    value: 'mint',
    label: 'Mint pulp',
    note: 'Cool pastel',
    color: '#cce3d8',
    shade: '#b5d2c5',
  },
] as const;

export const INKS = [
  {
    value: 'pink',
    label: 'Fluoro pink',
    note: 'Riso 807 · magenta',
    color: '#ff3f99',
    second: '#2d3bff',
  },
  {
    value: 'blue',
    label: 'Riso blue',
    note: 'Riso 700 · cobalt',
    color: '#1d5fe0',
    second: '#ff3f99',
  },
  {
    value: 'sun',
    label: 'Sunflower',
    note: 'Riso 022 · warm',
    color: '#f3b400',
    second: '#e51e7b',
  },
] as const;

export const SIZES = [
  { value: 'a3', label: 'A3', note: '297 × 420 mm', price: 16 },
  { value: 'a2', label: 'A2', note: '420 × 594 mm', price: 26 },
  { value: 'a1', label: 'A1', note: '594 × 841 mm', price: 42 },
] as const;

export type Paper = (typeof PAPERS)[number];
export type Ink = (typeof INKS)[number];
export type SizeOption = (typeof SIZES)[number];

export const paperChoices = choices(PAPERS, {
  value: (item) => item.value,
  label: (item) => item.label,
});

export const inkChoices = choices(INKS, {
  value: (item) => item.value,
  label: (item) => item.label,
});

export const sizeChoices = choices(SIZES, {
  value: (item) => item.value,
  label: (item) => item.label,
});
`;export{e as default};