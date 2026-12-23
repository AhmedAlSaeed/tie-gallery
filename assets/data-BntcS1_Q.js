var e=`export const fruits = ['berry', 'mango', 'kiwi', 'oat'] as const;
export type Fruit = (typeof fruits)[number];
export type Pour = Readonly<Record<Fruit, number>>;

export interface Pulp {
  readonly label: string;
  readonly colour: string;
  readonly shade: string;
  readonly glow: string;
  readonly ink: string;
  readonly kcal: number;
}

export const pulps: Readonly<Record<Fruit, Pulp>> = {
  berry: {
    label: 'Berry',
    colour: '#a80f4e',
    shade: '#74063a',
    glow: '#e2397c',
    ink: '#fff3dc',
    kcal: 0.45,
  },
  mango: {
    label: 'Mango',
    colour: '#ff9d0a',
    shade: '#db6b00',
    glow: '#ffc64a',
    ink: '#34062a',
    kcal: 0.62,
  },
  kiwi: {
    label: 'Kiwi',
    colour: '#86c91c',
    shade: '#4f8f0d',
    glow: '#bdec56',
    ink: '#34062a',
    kcal: 0.58,
  },
  oat: {
    label: 'Oat milk',
    colour: '#fff0d2',
    shade: '#e2c08c',
    glow: '#ffffff',
    ink: '#34062a',
    kcal: 0.46,
  },
};

export const JAR = 800;
export const GLASS = 200;
`;export{e as default};