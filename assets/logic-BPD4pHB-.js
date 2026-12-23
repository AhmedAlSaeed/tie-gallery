var e=`import {
  ADULT,
  COLUMNS,
  FILM,
  JUNIOR,
  PLACES,
  PRICES,
  ROWS,
  SHOWTIMES,
  type Showtime,
} from './data';

type SnackCounts = Readonly<Record<keyof typeof PRICES, number>>;

const AISLE = 0.75;
const HALF = (COLUMNS.length - 1) / 2 + AISLE;
const PITCH = 77;
const SAG = 24;

export const showtimeOf = (time: string): Showtime =>
  SHOWTIMES.find((show) => show.value === time) ?? SHOWTIMES[1];

export const seatOptions = (time: string) => {
  const taken: readonly string[] = showtimeOf(time).taken;
  return ROWS.flatMap((row) =>
    COLUMNS.map((column) => {
      const value = \`\${row}\${column}\`;
      const free = !taken.includes(value);
      return {
        value,
        label: \`Row \${row}, seat \${column}\${free ? '' : ', taken'}\`,
        disabled: !free,
      };
    }),
  );
};

export const offsetOf = (column: number): number =>
  column - 1 + (column > 3 ? AISLE : 0) + (column > 7 ? AISLE : 0) - HALF;

export const curveAt = (row: (typeof ROWS)[number], offset: number) => {
  const place = PLACES[row];
  const bend = (offset / HALF) ** 2;
  return {
    x: 485 + offset * PITCH * place.scale,
    y: place.y - bend * SAG * place.scale,
    smallX: 195 + offset * PITCH * place.smallScale,
    smallY: place.smallY - bend * 10,
    tilt: -(offset / HALF) * 6,
  };
};

export const billOf = (seats: number, kids: number, snacks: SnackCounts) => {
  const juniors = Math.min(seats, Math.max(0, kids));
  const adults = seats - juniors;
  const extras = snacks.corn * PRICES.corn + snacks.tea * PRICES.tea + snacks.nuts * PRICES.nuts;
  return {
    seats,
    juniors,
    adults,
    snacks: extras,
    total: adults * ADULT + juniors * JUNIOR + extras,
  };
};

export const hashOf = (text: string): number => {
  let hash = 2166136261;
  for (const letter of text) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
  return hash >>> 0;
};

export const barsOf = (code: string) => {
  let x = 0;
  let seed = hashOf(code);
  return Array.from({ length: 34 }, () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const width = 1 + ((seed >>> 9) % 3);
    const bar = { x, width };
    x += width + 1 + ((seed >>> 17) % 2);
    return bar;
  });
};

export const printTicket = (
  booking: { readonly time: string; readonly seats: readonly string[] },
  total: number,
) => {
  const code = hashOf(\`\${booking.time}/\${booking.seats.join('-')}/\${total}\`)
    .toString(36)
    .toUpperCase()
    .padStart(6, '0')
    .slice(-6);
  return {
    film: FILM,
    time: booking.time,
    session: showtimeOf(booking.time).label,
    seats: [...booking.seats],
    total,
    code: \`VC-\${code}\`,
  };
};

export type Ticket = ReturnType<typeof printTicket>;
`;export{e as default};