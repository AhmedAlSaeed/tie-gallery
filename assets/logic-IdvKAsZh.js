var e=`export const services = ['surface', 'air', 'express'] as const;

export type Service = (typeof services)[number];

const rates: Readonly<Record<Service, { readonly base: number; readonly step: number }>> = {
  surface: { base: 1.4, step: 0.35 },
  air: { base: 2.1, step: 0.6 },
  express: { base: 6.5, step: 0.9 },
};

export const postageOf = (service: Service | undefined, weight: number): number => {
  const rate = rates[service ?? 'air'];
  const steps = Math.max(0, Math.ceil((weight - 20) / 100));
  return Math.round((rate.base + steps * rate.step) * 100) / 100;
};

export const needleOf = (weight: number | undefined): number =>
  -120 + (Math.min(2000, Math.max(0, weight ?? 0)) / 2000) * 240;
`;export{e as default};