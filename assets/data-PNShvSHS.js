var e=`import { choices } from '@tiekit/form/checks';
import type { InferOutput } from 'valibot';
import type { brief } from '../Brief';

type Brief = InferOutput<typeof brief>;

export type BriefRecord = Omit<Brief, 'email' | 'budget'> &
  Partial<Pick<Brief, 'email' | 'budget'>>;

export const BUDGETS = [
  { id: 'starter', label: '$10–25k', note: 'Focused sprint' },
  { id: 'mid', label: '$25–60k', note: 'Identity + site' },
  { id: 'partner', label: '$60k+', note: 'Ongoing partner' },
] as const;

export const TIMELINES = [
  { id: 'q3', label: 'By Q3 2027' },
  { id: 'q4', label: 'By Q4 2027' },
  { id: 'flex', label: 'Flexible' },
] as const;

export const ROLES = [
  { id: 'author', label: 'Author', note: 'Writes and sends the brief' },
  { id: 'editor', label: 'Editor', note: 'Reviews it and approves' },
  { id: 'reader', label: 'Reader', note: 'Reads it, private details withheld' },
] as const;

export type Role = (typeof ROLES)[number]['id'];

export type Receipt = {
  readonly status: 'sent' | 'approved';
  readonly ref: string;
  readonly title: string;
  readonly company: string;
  readonly timeline: string;
  readonly services: readonly string[];
  readonly record: BriefRecord;
};

export const SERVICES = [
  { id: 'brand', label: 'Brand system' },
  { id: 'web', label: 'Website' },
  { id: 'product', label: 'Product UI' },
  { id: 'motion', label: 'Motion & 3D' },
  { id: 'print', label: 'Print & packaging' },
] as const;

export const services = choices(SERVICES, {
  value: (item) => item.id,
  label: (item) => item.label,
});

export const budgets = choices(BUDGETS, {
  value: (item) => item.id,
  label: (item) => item.label,
});

export const timelines = choices(TIMELINES, {
  value: (item) => item.id,
  label: (item) => item.label,
});
`;export{e as default};