var e=`import { choices } from '@tiekit/form/checks';

export const TRACKS = [
  { id: 'design', name: 'Design', detail: 'Interfaces, systems, and type' },
  { id: 'engineering', name: 'Engineering', detail: 'Tools, runtimes, and data' },
  { id: 'research', name: 'Research', detail: 'Field notes and experiments' },
] as const;

export function referenceOf(name: string): string {
  const letters = name
    .trim()
    .split(/\\s+/)
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const stamp = String(Date.now() % 10000).padStart(4, '0');
  return \`FL-\${letters || 'AP'}-\${stamp}\`;
}

export function relativeTime(savedAt: number, now = Date.now()): string {
  const seconds = Math.max(0, Math.round((now - savedAt) / 1000));
  if (seconds < 30) return 'just now';
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return \`\${minutes} min ago\`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return \`\${hours} h ago\`;
  return \`\${Math.round(hours / 24)} d ago\`;
}

export const tracks = choices(TRACKS, {
  value: (item) => item.id,
  label: (item) => \`\${item.name} — \${item.detail}\`,
});
`;export{e as default};