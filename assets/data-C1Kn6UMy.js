var e=`import { choices } from '@tiekit/form/checks';
import { token } from '@tiekit/form/registry';
export type WrapStyle = 'ornate' | 'minimal';

export const WRAP = token<WrapStyle>('herbarium-wrap');

export const HABITATS = [
  { value: 'riparian', label: 'Riparian shade' },
  { value: 'meadow', label: 'Montane meadow' },
  { value: 'scree', label: 'Alpine scree' },
  { value: 'dune', label: 'Coastal dune' },
] as const;

export const habitatOptions = choices(HABITATS, {
  value: (item) => item.value,
  label: (item) => item.label,
}).options;

export const SAMPLE = {
  taxon: 'Magnolia grandiflora',
  collector: 'E. M. Hartwell',
  habitat: 'riparian',
  notes: 'Fragrant ivory blooms on a south-facing woodland edge; pressed at first light.',
} as const;
`;export{e as default};