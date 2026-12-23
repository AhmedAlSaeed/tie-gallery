var e=`import type { InferOutput } from 'valibot';
import type { reefSchema } from '../Reef';
import { habitatChoices, siteChoices } from './data';

export const gaugeTopOf = (depth: number): number => (depth / 40) * 100;

export const buildLog = (filed: InferOutput<typeof reefSchema>) => {
  const site = siteChoices.get(filed.site);
  const habitat = habitatChoices.get(filed.habitat).label;
  const depth = Math.max(12, Math.min(40, Number(filed.depth) || 18));
  const hash = [...\`\${filed.diver}:\${site.id}:\${filed.depth}\`].reduce(
    (sum, character) => sum + character.charCodeAt(0),
    0,
  );
  return {
    code: \`RL-\${site.code}-\${String((hash % 9000) + 1000)}\`,
    site,
    depth: String(depth),
    habitat,
    buddy: filed.buddy,
    diver: filed.diver,
    email: filed.email,
    notes: (filed.notes ?? '').trim(),
  };
};
`;export{e as default};