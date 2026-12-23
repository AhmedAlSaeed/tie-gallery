var e=`export type SceneId = 'salt' | 'copper' | 'bakery' | 'lift' | 'tigers' | 'choir';

export interface Show {
  readonly title: string;
  readonly line: string;
  readonly kind: string;
  readonly crew: readonly (readonly [job: string, name: string])[];
  readonly scene: string;
}

export const SHOWS: Readonly<Record<SceneId, Show>> = {
  salt: {
    title: 'Salt Moon',
    line: 'The sea left in one night. Ines walks out to find where it went.',
    kind: 'Mystery',
    crew: [
      ['Ines', 'Marta Oyelaran'],
      ['The Keeper', 'Dov Lindqvist'],
      ['Voice of the tide', 'Yuna Castell'],
      ['Written by', 'Pell Abara'],
      ['Moon operator', 'Jo Hartig'],
      ['Salt, by the tonne', 'Rafe Okonjo'],
    ],
    scene: 'After the credits: far out on the flats, the lantern goes out.',
  },
  copper: {
    title: 'Copper Bay',
    line: 'Two harbor pilots, one tugboat, and a debt that floats.',
    kind: 'Crime drama',
    crew: [
      ['Nell', 'Asta Moreau'],
      ['Big Tomas', 'Henrik Sable'],
      ['The Tug', 'Herself'],
      ['Written by', 'Lio Farrow'],
      ['Crane choreography', 'Bea Lund'],
      ['Gull wrangler', 'Piotr Quill'],
    ],
    scene: 'After the credits: the tug answers a radio call from nobody.',
  },
  bakery: {
    title: 'Night Bakery',
    line: 'Open from midnight to four. Every order comes with a secret.',
    kind: 'Comfort',
    crew: [
      ['Odile', 'Fern Achterberg'],
      ['The regular', 'Sami Kovac'],
      ['Written by', 'Noor Tamsin'],
      ['Bread double', 'Gil Pereira'],
      ['Steam', 'Ottilie Rusk'],
      ['Eaten by', 'The whole crew'],
    ],
    scene: 'After the credits: the shop bell rings at five past four.',
  },
  lift: {
    title: 'The Long Elevator',
    line: 'Floor 40. Floor 41. Floor 41 again.',
    kind: 'Thriller',
    crew: [
      ['Passenger', 'Cleo Vance'],
      ['The Operator', 'Bram Osei'],
      ['Floor 41', 'Floor 40'],
      ['Written by', 'Hana Dressler'],
      ['Button design', 'Milo Trent'],
      ['Hold music', 'The Shafts'],
    ],
    scene: 'After the credits: the doors open one more time.',
  },
  tigers: {
    title: 'Paper Tigers',
    line: 'A folded army wakes up in the back room of a print shop.',
    kind: 'Animation',
    crew: [
      ['Tiger, eldest', 'Ravi Solheim'],
      ['Tiger, creased', 'Imke Bright'],
      ['The Scissors', 'Leon Achebe'],
      ['Written by', 'Suki Marlow'],
      ['Folding lead', 'Dana Voss'],
      ['Paper cuts', 'Everyone'],
    ],
    scene: 'After the credits: something unfolds in the recycling bin.',
  },
  choir: {
    title: 'Dust Choir',
    line: 'Nine singers cross the rings of a planet that hums back.',
    kind: 'Space opera',
    crew: [
      ['First alto', 'Isolde Banerjee'],
      ['Captain', 'Wren Falk'],
      ['The Planet', 'A 9 ton gong'],
      ['Written by', 'Teo Marchetti'],
      ['Ring polish', 'Anouk Bell'],
      ['Silence', 'Recorded on site'],
    ],
    scene: 'After the credits: a tenth voice joins in.',
  },
};

const BY_ID: Readonly<Record<string, Show | undefined>> = SHOWS;

export const showOf = (scene: string): Show => BY_ID[scene] ?? SHOWS.salt;

const season = (
  name: string,
  seen: number,
  ...episodes: readonly (readonly [string, number])[]
) => ({
  name,
  episodes: episodes.map(([title, minutes], index) => ({ title, minutes, seen: index < seen })),
});

export const LINEUP = [
  {
    scene: 'salt',
    seasons: [
      season(
        'Season 1',
        4,
        ['Low water', 48],
        ['The keeper', 44],
        ['Tracks', 51],
        ['White out', 46],
      ),
      season(
        'Season 2',
        2,
        ['Return', 52],
        ['Undertow', 47],
        ['The far lamp', 49],
        ['High water', 61],
      ),
    ],
  },
  {
    scene: 'copper',
    seasons: [
      season(
        'Season 1',
        5,
        ['Slack tide', 42],
        ['Ballast', 40],
        ['The debt', 44],
        ['Tow rope', 41],
        ['Harbor lights', 55],
      ),
    ],
  },
  {
    scene: 'choir',
    seasons: [
      season(
        'Season 1',
        1,
        ['Warm up', 58],
        ['Second ring', 54],
        ['Rests', 49],
        ['Call', 56],
        ['Response', 64],
      ),
    ],
  },
  {
    scene: 'bakery',
    seasons: [
      season('Season 1', 3, ['Rye', 24], ['Brioche', 26], ['Sourdough', 25]),
      season('Season 2', 0, ['Panettone', 27], ['Flatbread', 24], ['Crumbs', 31]),
    ],
  },
  {
    scene: 'lift',
    seasons: [season('Season 1', 0, ['Lobby', 38], ['Mezzanine', 36], ['41', 41], ['41', 41])],
  },
  {
    scene: 'tigers',
    seasons: [
      season(
        'Season 1',
        2,
        ['First fold', 22],
        ['Creased', 21],
        ['Shredder', 23],
        ['Origami war', 28],
      ),
    ],
  },
];

export type Entry = (typeof LINEUP)[number];
`;export{e as default};