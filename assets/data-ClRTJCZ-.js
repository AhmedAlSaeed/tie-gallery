var e=`export const FILM = 'The Last Orchard';
export const ADULT = 10;
export const JUNIOR = 6;

export const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;
export const COLUMNS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export const SHOWTIMES = [
  {
    value: '18:00',
    label: 'Dusk',
    mood: 'dusk',
    taken: ['A2', 'A3', 'B6', 'B7', 'C1', 'C2', 'C8', 'D3', 'D9', 'E5', 'E6', 'F8', 'F9'],
  },
  {
    value: '21:00',
    label: 'Night',
    mood: 'night',
    taken: ['A5', 'B2', 'B3', 'B8', 'C5', 'C6', 'C9', 'D2', 'D8', 'E3', 'E9', 'E10', 'F1', 'F7'],
  },
  {
    value: '23:40',
    label: 'Late',
    mood: 'late',
    taken: ['A7', 'B4', 'C2', 'C7', 'D10', 'E1', 'F4', 'F5'],
  },
] as const;

export type Showtime = (typeof SHOWTIMES)[number];
export type SnackArt = 'corn' | 'tea' | 'nuts' | 'booster';

export const PRICES = { corn: 4, tea: 3, nuts: 5 } as const;

type RowPlace = {
  readonly y: number;
  readonly scale: number;
  readonly smallY: number;
  readonly smallScale: number;
};

export const PLACES: Readonly<Record<(typeof ROWS)[number], RowPlace>> = {
  A: { y: 316, scale: 0.54, smallY: 46, smallScale: 0.36 },
  B: { y: 345, scale: 0.61, smallY: 82, smallScale: 0.375 },
  C: { y: 379, scale: 0.69, smallY: 119, smallScale: 0.39 },
  D: { y: 419, scale: 0.78, smallY: 158, smallScale: 0.405 },
  E: { y: 466, scale: 0.88, smallY: 199, smallScale: 0.42 },
  F: { y: 521, scale: 1, smallY: 242, smallScale: 0.435 },
};
`;export{e as default};