var e=`import { choices } from '@tiekit/form/checks';

export const SHIPPING = [
  { id: 'standard', label: 'Standard', note: '4—6 working days', price: 'Free' },
  { id: 'express', label: 'Express', note: '1—2 working days', price: '$18' },
] as const;

export const STEPS = ['Bag', 'Details', 'Done'] as const;

export const shippingChoices = choices(SHIPPING, {
  value: (item) => item.id,
  label: (item) => item.label,
});
`;export{e as default};