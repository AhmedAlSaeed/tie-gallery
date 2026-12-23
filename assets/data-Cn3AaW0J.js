var e=`import type { Look } from './schema';

export const coatNames = [
  'Mint',
  'Lilac',
  'Honey',
  'Ember',
  'Rose',
  'Dusk',
  'Moss',
  'Birch',
  'Bluebell',
  'Toadstool',
  'Fern',
  'Peat',
] as const;
export const earNames = ['Sprout', 'Bunny', 'Bear', 'Twig', 'Moth'] as const;
export const eyeNames = ['Dewdrop', 'Bead', 'Drowsy', 'Amber', 'Moon'] as const;
export const moodNames = ['Cheery', 'Shy', 'Cheeky', 'Grumpy', 'Dreamy'] as const;
export const keepsakeNames = ['Bare', 'Acorn cap', 'Scarf', 'Daisies', 'Specs', 'Lantern'] as const;

export type Coat = (typeof coatNames)[number];
export type Ears = (typeof earNames)[number];
export type Eyes = (typeof eyeNames)[number];
export type Mood = (typeof moodNames)[number];
export type Keepsake = (typeof keepsakeNames)[number];

export type Pattern = 'plain' | 'spots' | 'stars' | 'flecks' | 'dashes' | 'bands';

export interface Fur {
  readonly light: string;
  readonly base: string;
  readonly deep: string;
  readonly belly: string;
  readonly dawn: string;
  readonly dusk: string;
  readonly mark: string;
  readonly pattern: Pattern;
}

export const furs: Readonly<Record<Coat, Fur>> = {
  Mint: {
    light: '#d6ffe9',
    base: '#74dfb2',
    deep: '#1c8a72',
    belly: '#f0fff3',
    dawn: '#ffe9b8',
    dusk: '#ff9d7a',
    mark: '#3fbf95',
    pattern: 'plain',
  },
  Lilac: {
    light: '#f3e6ff',
    base: '#c0a0f2',
    deep: '#6b47b3',
    belly: '#fcf5ff',
    dawn: '#fff1c4',
    dusk: '#8fd6c0',
    mark: '#9a76dc',
    pattern: 'spots',
  },
  Honey: {
    light: '#fff2b8',
    base: '#f7bd45',
    deep: '#b06a10',
    belly: '#fffbe2',
    dawn: '#d8f6ff',
    dusk: '#7fb6ea',
    mark: '#de9422',
    pattern: 'bands',
  },
  Ember: {
    light: '#ffd7ae',
    base: '#f4783f',
    deep: '#a5341a',
    belly: '#fff0dc',
    dawn: '#d6f5e6',
    dusk: '#5fae9f',
    mark: '#ce5120',
    pattern: 'plain',
  },
  Rose: {
    light: '#ffe5ea',
    base: '#f68fa6',
    deep: '#b03a5e',
    belly: '#fff6f3',
    dawn: '#e6fbd6',
    dusk: '#7cc7a4',
    mark: '#e0647f',
    pattern: 'flecks',
  },
  Dusk: {
    light: '#a9b6ee',
    base: '#4b57a6',
    deep: '#1f2560',
    belly: '#cfd6fb',
    dawn: '#ffd9c2',
    dusk: '#c46a9b',
    mark: '#ffe79a',
    pattern: 'stars',
  },
  Moss: {
    light: '#e4efa4',
    base: '#8fae47',
    deep: '#46631f',
    belly: '#f6f9d6',
    dawn: '#ffe5d0',
    dusk: '#e79a86',
    mark: '#64842c',
    pattern: 'flecks',
  },
  Birch: {
    light: '#ffffff',
    base: '#efe6d6',
    deep: '#9a8a74',
    belly: '#fffdf8',
    dawn: '#ffd9a8',
    dusk: '#d9694c',
    mark: '#4b4038',
    pattern: 'dashes',
  },
  Bluebell: {
    light: '#d7edff',
    base: '#6aa9f0',
    deep: '#2657a8',
    belly: '#f1f9ff',
    dawn: '#fff0be',
    dusk: '#f2a65f',
    mark: '#3f82d6',
    pattern: 'spots',
  },
  Toadstool: {
    light: '#ffc0b0',
    base: '#e0432f',
    deep: '#8a1a1c',
    belly: '#fff3e4',
    dawn: '#e2f6c6',
    dusk: '#6fae7c',
    mark: '#fff6ea',
    pattern: 'spots',
  },
  Fern: {
    light: '#c5f2c0',
    base: '#4aa765',
    deep: '#17573c',
    belly: '#ebfbdf',
    dawn: '#fff0c2',
    dusk: '#efb04f',
    mark: '#2c834b',
    pattern: 'bands',
  },
  Peat: {
    light: '#dcbf9f',
    base: '#8a6248',
    deep: '#44291d',
    belly: '#f6e6d1',
    dawn: '#d9f3f5',
    dusk: '#74b2c2',
    mark: '#6a4632',
    pattern: 'flecks',
  },
};

export const pip: Look = {
  name: 'Pip',
  coat: 'Mint',
  ears: 'Sprout',
  eyes: 'Dewdrop',
  mood: 'Cheery',
  keepsake: 'Scarf',
  stretch: 5,
  gaze: 6,
  lean: 0,
  blush: 5,
};

export const starters: readonly Look[] = [
  pip,
  {
    name: 'Dot',
    coat: 'Lilac',
    ears: 'Moth',
    eyes: 'Moon',
    mood: 'Dreamy',
    keepsake: 'Bare',
    stretch: 3,
    gaze: 8,
    lean: 6,
    blush: 7,
  },
  {
    name: 'Bramble',
    coat: 'Ember',
    ears: 'Twig',
    eyes: 'Amber',
    mood: 'Grumpy',
    keepsake: 'Lantern',
    stretch: 7,
    gaze: 5,
    lean: -4,
    blush: 2,
  },
];

export const quotes: Readonly<Record<Mood, string>> = {
  Cheery: 'Hums to the snails until the snails hum back.',
  Shy: 'Hides behind the rain, then waves anyway.',
  Cheeky: 'Owes every squirrel exactly one acorn.',
  Grumpy: 'Woke up in 1804. Still cross about it.',
  Dreamy: 'Keeps one small cloud for company.',
};
`;export{e as default};