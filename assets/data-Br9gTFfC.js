var e=`import { choices } from '@tiekit/form/checks';
export type Destination = {
  readonly id: string;
  readonly name: string;
  readonly days: number;
  readonly price: number;
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly tag: string;
};

export type Cabin = {
  readonly id: string;
  readonly name: string;
  readonly note: string;
  readonly factor: number;
};

export type Ticket = {
  readonly code: string;
  readonly traveler: string;
  readonly destination: Destination;
  readonly date: string;
  readonly cabin: Cabin;
  readonly passengers: number;
  readonly total: number;
};

export const destinations: readonly Destination[] = [
  {
    id: 'luna',
    name: 'Luna Gate',
    days: 3,
    price: 1840,
    x: 170,
    y: 155,
    color: '#7dd3fc',
    tag: 'Low orbit',
  },
  {
    id: 'io',
    name: 'Io Forge',
    days: 95,
    price: 8250,
    x: 135,
    y: 330,
    color: '#34d399',
    tag: 'Volcanic',
  },
  {
    id: 'mars',
    name: 'Ares Rise',
    days: 26,
    price: 4900,
    x: 400,
    y: 118,
    color: '#fb7185',
    tag: 'Red frontier',
  },
  {
    id: 'europa',
    name: 'Europa Deep',
    days: 210,
    price: 12400,
    x: 470,
    y: 300,
    color: '#a78bfa',
    tag: 'Ice ocean',
  },
  {
    id: 'titan',
    name: 'Titan Reach',
    days: 640,
    price: 18900,
    x: 340,
    y: 430,
    color: '#fbbf24',
    tag: 'Distant haze',
  },
];

export const cabins: readonly Cabin[] = [
  { id: 'cruiser', name: 'Cruiser', note: 'Standard berth', factor: 1 },
  { id: 'sleeper', name: 'Sleeper', note: 'Private pod', factor: 1.6 },
  { id: 'observation', name: 'Observation', note: 'Dome suite', factor: 2.1 },
];

export const stars = Array.from({ length: 52 }, (_, index) => ({
  x: (index * 97 + 31) % 540,
  y: (index * 53 + 17) % 500,
  r: (index % 4) * 0.35 + 0.55,
  o: 0.2 + (index % 5) * 0.13,
}));

export const destinationOptions = choices(destinations, {
  value: (item) => item.id,
  label: (item) => item.name,
}).options;

export const cabinOptions = choices(cabins, {
  value: (item) => item.id,
  label: (item) => item.name,
}).options;
`;export{e as default};