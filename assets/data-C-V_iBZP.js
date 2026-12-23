var e=`import { choices } from '@tiekit/form/checks';

export type DateChoice = {
  readonly id: string;
  readonly weekday: string;
  readonly day: string;
  readonly month: string;
};

export type TimeChoice = {
  readonly id: string;
  readonly label: string;
  readonly note: string;
};

export type Seating = {
  readonly id: string;
  readonly label: string;
  readonly note: string;
};

export type Booking = {
  readonly name: string;
  readonly email: string;
  readonly date: DateChoice;
  readonly time: TimeChoice;
  readonly party: number;
  readonly seating: Seating;
  readonly notes: string;
  readonly code: string;
};

export const DATES: readonly DateChoice[] = [
  { id: 'wed', weekday: 'Wed', day: '16', month: 'Jun' },
  { id: 'thu', weekday: 'Thu', day: '17', month: 'Jun' },
  { id: 'fri', weekday: 'Fri', day: '18', month: 'Jun' },
  { id: 'sat', weekday: 'Sat', day: '19', month: 'Jun' },
];

export const TIMES: readonly TimeChoice[] = [
  { id: 'early', label: '18:00', note: 'First sitting' },
  { id: 'prime', label: '19:30', note: 'Chef’s hour' },
  { id: 'late', label: '20:15', note: 'Tasting menu' },
  { id: 'night', label: '21:00', note: 'Late table' },
];

export const SEATS: readonly Seating[] = [
  { id: 'dining', label: 'Dining room', note: 'Candlelit, eleven tables' },
  { id: 'counter', label: 'Chef’s counter', note: 'Six seats, open kitchen' },
  { id: 'terrace', label: 'Terrace', note: 'Weather permitting' },
];

export const dates = choices(DATES, {
  value: (item) => item.id,
  label: (item) => item.weekday,
});

export const times = choices(TIMES, {
  value: (item) => item.id,
  label: (item) => item.label,
});

export const seats = choices(SEATS, {
  value: (item) => item.id,
  label: (item) => item.label,
});
`;export{e as default};