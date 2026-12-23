var e=`import { choices } from '@tiekit/form/checks';

export type Shape = {
  readonly id: string;
  readonly name: string;
  readonly hint: string;
  readonly icon: string;
};

export type Patch = {
  readonly code: string;
  readonly name: string;
  readonly shape: string;
  readonly cutoff: number;
  readonly resonance: number;
  readonly delay: number;
  readonly overdrive: boolean;
};

export const shapes: readonly Shape[] = [
  { id: 'sine', name: 'Sine', hint: 'Round', icon: 'M 2 8 C 8 0 14 0 20 8 C 26 16 32 16 38 8' },
  {
    id: 'square',
    name: 'Square',
    hint: 'Hollow',
    icon: 'M 2 12 L 12 12 L 12 4 L 24 4 L 24 12 L 36 12 L 36 4 L 40 4',
  },
  {
    id: 'saw',
    name: 'Saw',
    hint: 'Bright',
    icon: 'M 2 12 L 12 4 L 12 12 L 24 4 L 24 12 L 36 4 L 36 12 L 40 4',
  },
  { id: 'triangle', name: 'Triangle', hint: 'Soft', icon: 'M 2 12 L 12 4 L 22 12 L 32 4 L 42 12' },
];

export const verticalLines = Array.from({ length: 9 }, (_, index) => 30 + index * 57);
export const horizontalLines = Array.from({ length: 6 }, (_, index) => 32 + index * 34);

export const shapeChoices = choices(shapes, {
  value: (item) => item.id,
  label: (item) => item.name,
});
`;export{e as default};