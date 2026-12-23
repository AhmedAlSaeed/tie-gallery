var e=`import { choices } from '@tiekit/form/checks';

export const PASSES = [
  { id: 'studio', label: 'Studio', sub: 'Thu + Fri', price: 'CHF 180' },
  { id: 'full', label: 'Full', sub: 'All three days', price: 'CHF 260' },
  { id: 'student', label: 'Student', sub: 'With valid ID', price: 'CHF 95' },
] as const;

export const ROLES = [
  { id: 'attendee', label: 'Attendee', note: 'Registers for a pass' },
  { id: 'desk', label: 'Desk', note: 'Checks a ticket in' },
  { id: 'guest', label: 'Guest', note: 'Sees the ticket, contact withheld' },
] as const;

export type Role = (typeof ROLES)[number]['id'];

export const passes = choices(PASSES, {
  value: (item) => item.id,
  label: (item) => item.label,
});
`;export{e as default};