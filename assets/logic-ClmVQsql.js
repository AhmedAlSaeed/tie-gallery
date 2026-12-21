var e=`import {
  CARRIAGES,
  DEPARTURES,
  ROUTES,
  type Carriage,
  type Departure,
  type Point,
  type RailRoute,
} from './data';
import type { InferOutput } from 'valibot';
import type { railSchema } from '../Rail';

export const routeById = (id: string): RailRoute =>
  ROUTES.find((route) => route.id === id) ?? ROUTES[0]!;

export const carriageById = (id: string): Carriage =>
  CARRIAGES.find((carriage) => carriage.id === id) ?? CARRIAGES[0]!;

export const routePath = (points: readonly Point[]): string =>
  points.map((point, index) => \`\${index === 0 ? 'M' : 'L'} \${point[0]} \${point[1]}\`).join(' ');

export const pointAlong = (
  points: readonly Point[],
  fraction: number,
): { readonly x: number; readonly y: number } => {
  const jumps = points.slice(1).map((point, index) => {
    const previous = points[index] ?? point;
    return Math.hypot(point[0] - previous[0], point[1] - previous[1]);
  });
  const total = jumps.reduce((sum, length) => sum + length, 0);
  let target = Math.max(0, Math.min(1, fraction)) * total;
  for (let index = 0; index < jumps.length; index += 1) {
    const length = jumps[index] ?? 0;
    const start = points[index] ?? points[0] ?? [0, 0];
    const end = points[index + 1] ?? start;
    if (target <= length || index === jumps.length - 1) {
      const ratio = length === 0 ? 0 : Math.max(0, Math.min(1, target / length));
      return {
        x: start[0] + (end[0] - start[0]) * ratio,
        y: start[1] + (end[1] - start[1]) * ratio,
      };
    }
    target -= length;
  }
  return { x: points[0]?.[0] ?? 0, y: points[0]?.[1] ?? 0 };
};

export const stationLabel = (
  index: number,
  point: Point,
  last: number,
): { readonly x: number; readonly y: number; readonly anchor: 'start' | 'middle' | 'end' } => {
  if (index === 0) return { x: point[0] + 3, y: point[1] + 21, anchor: 'start' };
  if (index === last) return { x: point[0] - 4, y: point[1] - 13, anchor: 'end' };
  return { x: point[0], y: point[1] - 12, anchor: 'middle' };
};

export const yen = (amount: number): string => \`¥\${Math.round(amount).toLocaleString('en-US')}\`;

export const departureOf = (value: string | undefined): Departure =>
  DEPARTURES.find((item) => item.value === value) ?? DEPARTURES[0]!;

export const partySizeOf = (value: string | undefined): number =>
  Math.max(1, Math.min(4, Number(value) || 1));

export const fareOf = (route: RailRoute, carriage: Carriage, party: number): string =>
  yen(route.fare * carriage.factor * party);

export const buildTicket = (filed: InferOutput<typeof railSchema> & { readonly fare: string }) => {
  const line = routeById(filed.route);
  const carriage = carriageById(filed.carriage);
  const count = partySizeOf(filed.passengers);
  const hash = [...\`\${filed.name}:\${line.id}:\${filed.date}\`].reduce(
    (sum, character) => sum + character.charCodeAt(0),
    0,
  );
  const departure =
    DEPARTURES.find((item) => item.value === filed.departure)?.label ?? filed.departure;
  return {
    code: \`KYO-\${line.id.slice(0, 3).toUpperCase()}-\${String((hash % 9000) + 1000)}\`,
    name: filed.name,
    email: filed.email,
    line: line.label,
    lineShort: line.short,
    from: line.from,
    to: line.to,
    fromJp: line.fromJp,
    toJp: line.toJp,
    date: filed.date,
    departure,
    carriage: carriage.label,
    carriageJp: carriage.jp,
    passengers: \`\${count} \${count === 1 ? 'passenger' : 'passengers'}\`,
    fare: filed.fare,
    coach: \`\${carriage.code}-0\${(hash % 5) + 1}\`,
    seat: \`\${(hash % 7) + 1}\${String.fromCharCode(65 + (hash % 4))}\`,
    minutes: line.minutes,
    platform: line.platform,
  };
};
`;export{e as default};