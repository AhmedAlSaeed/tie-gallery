var e=`import { SERVICES, type BriefRecord, type Receipt, type Role } from './data';

export const labelFor = (
  list: readonly { readonly id: string; readonly label: string }[],
  id: string,
): string => list.find((item) => item.id === id)?.label ?? id;

export const receiptRef = (serviceCount: number, titleLength: number): string =>
  \`BRF-27-\${String(100 + serviceCount * 24 + titleLength * 3).slice(0, 3)}\`;

export const ROLE_ACTION: Readonly<Record<Role, 'send' | 'approve'>> = {
  author: 'send',
  editor: 'approve',
  reader: 'send',
};

export const receiptFrom = (value: BriefRecord, status: Receipt['status']): Receipt => ({
  status,
  ref: receiptRef(value.services.length, value.title.length),
  title: value.title,
  company: value.company,
  timeline: value.timeline,
  services: value.services.map((id) => labelFor(SERVICES, id)),
  record: value,
});
`;export{e as default};