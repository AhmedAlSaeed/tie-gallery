var e=`import { SHIPPING } from './data';

export const UNIT_PRICE = 168;

const [standardShipping] = SHIPPING;

export const shippingIdOf = (value: string | undefined): string => value ?? 'standard';

export const shippingInfo = (id: string): (typeof SHIPPING)[number] =>
  SHIPPING.find((item) => item.id === id) ?? standardShipping;

export const deliveryFor = (id: string): number => (id === 'express' ? 18 : 0);

export const subtotalFor = (qty: number): number => qty * UNIT_PRICE;

export const money = (value: number): string => \`$\${value.toFixed(0)}\`;

export const orderCode = (qty: number, id: string): string =>
  \`MRW-\${String(4080 + qty * 19 + (id === 'express' ? 6 : 0))}\`;

export const CRATE_QTY = 4;
`;export{e as default};