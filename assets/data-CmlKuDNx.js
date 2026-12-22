var e=`import { choices } from '@tiekit/form/checks';
export type HabitatId = 'ocean' | 'forest' | 'desert';
export type AnimalId = 'shelly' | 'pip' | 'rowan' | 'olive' | 'sunny' | 'flick';

export interface HabitatInfo {
  readonly id: HabitatId;
  readonly name: string;
  readonly place: string;
  readonly mismatch: string;
}

export interface AnimalInfo {
  readonly id: AnimalId;
  readonly name: string;
  readonly kind: string;
  readonly home: HabitatId;
  readonly color: string;
  readonly clue: string;
}

export const HABITATS: readonly HabitatInfo[] = [
  {
    id: 'ocean',
    name: 'Ocean',
    place: 'Coral Cove',
    mismatch: 'too splashy and salty for a land animal',
  },
  {
    id: 'forest',
    name: 'Forest',
    place: 'Mossy Woods',
    mismatch: 'shady and full of trees, with no waves or sand',
  },
  {
    id: 'desert',
    name: 'Desert',
    place: 'Sunny Dunes',
    mismatch: 'hot and dry, with no water or leafy shade',
  },
];

export const ANIMALS: readonly AnimalInfo[] = [
  {
    id: 'pip',
    name: 'Pip',
    kind: 'clownfish',
    home: 'ocean',
    color: '#f58a3d',
    clue: 'Clownfish dart between soft sea anemones in salty water.',
  },
  {
    id: 'olive',
    name: 'Olive',
    kind: 'owl',
    home: 'forest',
    color: '#b47f4c',
    clue: 'Owls perch in tall mossy branches and hoot at the moon.',
  },
  {
    id: 'sunny',
    name: 'Sunny',
    kind: 'camel',
    home: 'desert',
    color: '#dfa758',
    clue: 'Camels carry their humps across warm golden dunes.',
  },
  {
    id: 'shelly',
    name: 'Shelly',
    kind: 'sea turtle',
    home: 'ocean',
    color: '#5fb37a',
    clue: 'Sea turtles paddle through rolling waves and nibble sea grass.',
  },
  {
    id: 'flick',
    name: 'Flick',
    kind: 'fennec fox',
    home: 'desert',
    color: '#f3c986',
    clue: 'Fennec foxes listen for beetles under the warm desert sand.',
  },
  {
    id: 'rowan',
    name: 'Rowan',
    kind: 'red fox',
    home: 'forest',
    color: '#e97336',
    clue: 'Red foxes tiptoe through ferns and fallen leaves.',
  },
];

export const homeOf = (id: HabitatId): HabitatInfo =>
  HABITATS.find((habitat) => habitat.id === id) ?? HABITATS[0]!;

export const animalOf = (id: AnimalId): AnimalInfo =>
  ANIMALS.find((animal) => animal.id === id) ?? ANIMALS[0]!;

export const habitatOptions = choices(HABITATS, {
  value: (habitat) => habitat.id,
  label: (habitat) => habitat.name,
}).options;
`;export{e as default};