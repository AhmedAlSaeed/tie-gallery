var e=`import { token } from '@tiekit/form/registry';
export type WrapStyle = 'ornate' | 'minimal';

export const WRAP = token<WrapStyle>('herbarium-wrap');

export const HABITATS = [
  { value: 'riparian', label: 'Riparian shade' },
  { value: 'meadow', label: 'Montane meadow' },
  { value: 'scree', label: 'Alpine scree' },
  { value: 'dune', label: 'Coastal dune' },
] as const;

export const SAMPLE = {
  taxon: 'Magnolia grandiflora',
  collector: 'E. M. Hartwell',
  habitat: 'riparian',
  notes: 'Fragrant ivory blooms on a south-facing woodland edge; pressed at first light.',
} as const;

export const FIELD_INDEX: Readonly<Record<string, string>> = {
  taxon: '01',
  collector: '02',
  habitat: '03',
  notes: '04',
};

export const FIELD_FAULTS: Readonly<Record<string, string>> = {
  taxon: 'Nomenclature incomplete',
  collector: 'Collector unnamed',
  habitat: 'Habitat unrecorded',
  notes: 'Field note too brief',
};
`;export{e as default};