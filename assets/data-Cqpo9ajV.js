var e=`export const clothNames = [
  'Regatta',
  'Gingham',
  'Sunray',
  'Polka',
  'Patchwork',
  'Harbour',
] as const;
export type Cloth = (typeof clothNames)[number];

export interface Dye {
  readonly main: string;
  readonly side: string;
  readonly accent: string;
  readonly thread: string;
}

export const dyes: Readonly<Record<Cloth, Dye>> = {
  Regatta: { main: '#ff4f3d', side: '#fff6e6', accent: '#ffc42e', thread: '#ffffff' },
  Gingham: { main: '#2f7de1', side: '#eef6ff', accent: '#ff7f50', thread: '#ffffff' },
  Sunray: { main: '#ffb319', side: '#ff6f2c', accent: '#ffe9a6', thread: '#ffffff' },
  Polka: { main: '#ef3f74', side: '#ffe3ec', accent: '#3bc6b4', thread: '#ffffff' },
  Patchwork: { main: '#1fa38c', side: '#ffd54a', accent: '#f0563f', thread: '#ffffff' },
  Harbour: { main: '#16407f', side: '#f4f1e4', accent: '#ff5b45', thread: '#ffd54a' },
};
`;export{e as default};