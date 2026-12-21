var e=`import { isoDay } from '@tiekit/language/format';
import type { InferOutput } from 'valibot';
import type { capsule } from '../TimeCapsule';
import { SEALS, type Seal } from './data';

export const firstOpeningDay = (): string => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return isoDay(tomorrow);
};

export const addYears = (years: number): string => {
  const future = new Date();
  future.setFullYear(future.getFullYear() + years);
  return isoDay(future);
};

export const longDate = (value: string): string => {
  const parsed = new Date(\`\${value}T00:00:00\`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

export const yearsUntil = (value: string): number => {
  const parsed = new Date(\`\${value}T00:00:00\`);
  if (Number.isNaN(parsed.getTime())) return 0;
  return Math.max(0, (parsed.getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 365.25));
};

export const initialsOf = (name: string): string => {
  const parts = name
    .trim()
    .split(/\\s+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) return '✦';
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
};

export const capsuleCode = (recipient: string, sender: string, date: string): string => {
  let hash = 19;
  for (const character of \`\${recipient}:\${sender}:\${date}\`) {
    hash = (hash * 41 + character.charCodeAt(0)) % 9973;
  }
  return \`CAP-\${date.slice(0, 4)}-\${String(hash).padStart(4, '0')}\`;
};

export const sealOf = (id: string): Seal => SEALS.find((item) => item.id === id) ?? SEALS[0]!;

export const capsuleOf = (input: InferOutput<typeof capsule>) => {
  const recipient = input.recipient.trim();
  const sender = input.sender.trim();
  const date = input.date;
  return {
    code: capsuleCode(recipient, sender, date),
    recipient,
    sender,
    message: input.message.trim(),
    date,
    seal: sealOf(input.seal),
  };
};
`;export{e as default};