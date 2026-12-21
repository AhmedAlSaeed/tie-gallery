var e=`import { isoDay } from '@tiekit/language/format';
import { cabins, destinations, type Cabin, type Destination, type Ticket } from './data';

export const money = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

export const firstLaunchDay = (): string => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return isoDay(tomorrow);
};

export const formatDate = (value: string): string => {
  const parsed = new Date(\`\${value}T00:00:00\`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const destinationById = (id: string): Destination =>
  destinations.find((item) => item.id === id) ?? destinations[0]!;

export const cabinById = (id: string): Cabin => cabins.find((item) => item.id === id) ?? cabins[0]!;

export const totalFare = (destination: Destination, cabin: Cabin, passengers: number): number =>
  Math.round(destination.price * cabin.factor) * passengers;

const ticketCode = (dest: Destination, traveler: string, date: string): string => {
  let hash = 7;
  for (const character of \`\${dest.id}\${traveler}\${date}\`) {
    hash = (hash * 31 + character.charCodeAt(0)) % 9973;
  }
  return \`KST-\${dest.id.slice(0, 3).toUpperCase()}-\${String(hash).padStart(4, '0')}\`;
};

export const routeFor = (dest: Destination) => {
  const midX = (280 + dest.x) / 2;
  const midY = (260 + dest.y) / 2;
  const dx = dest.x - 280;
  const dy = dest.y - 260;
  const controlX = midX - dy * 0.22;
  const controlY = midY + dx * 0.22;
  return {
    path: \`M 280 260 Q \${controlX.toFixed(1)} \${controlY.toFixed(1)} \${dest.x} \${dest.y}\`,
    shipX: 0.25 * 280 + 0.5 * controlX + 0.25 * dest.x,
    shipY: 0.25 * 260 + 0.5 * controlY + 0.25 * dest.y,
  };
};

export type TicketInput = {
  readonly destination: string;
  readonly traveler: string;
  readonly date: string;
  readonly cabin: string;
  readonly passengers: number;
  readonly total: number;
};

export const issueTicket = (input: TicketInput): Ticket => {
  const dest = destinationById(input.destination);
  const cabin = cabinById(input.cabin);
  const traveler = input.traveler.trim();
  return {
    code: ticketCode(dest, traveler, input.date),
    traveler,
    destination: dest,
    date: input.date,
    cabin,
    passengers: input.passengers,
    total: input.total,
  };
};
`;export{e as default};