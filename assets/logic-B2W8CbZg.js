var e=`import { PASSES, type Role } from './data';

const [, fullPass] = PASSES;

export const passLabelOf = (id: string): string =>
  PASSES.find((item) => item.id === id)?.label ?? fullPass.label;

export const passOf = (id: string): (typeof PASSES)[number] =>
  PASSES.find((item) => item.id === id) ?? fullPass;

export const passDates = (pass: string): string =>
  pass === 'studio' ? '14—15 Oct 2027' : '14—16 Oct 2027';

export const ticketCode = (name: string, pass: string): string => {
  const seed = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return \`F27-\${pass.slice(0, 2).toUpperCase()}-\${String((seed % 900) + 100)}\`;
};

export const ROLE_ACTION: Readonly<Record<Role, 'register' | 'checkIn'>> = {
  attendee: 'register',
  desk: 'checkIn',
  guest: 'register',
};
`;export{e as default};