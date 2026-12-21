var e=`import type { InferOutput } from 'valibot';
import type { reefSchema } from '../Reef';
import { GAUGE_STOPS, HABITATS, SITES } from './data';

export const gaugeTopOf = (stopIndex: number): number =>
  ((GAUGE_STOPS[stopIndex]?.depth ?? 0) / 40) * 100;

export const buildLog = (filed: InferOutput<typeof reefSchema>) => {
  const site = SITES.find((item) => item.id === filed.site) ?? SITES[0]!;
  const habitat = HABITATS.find((item) => item.id === filed.habitat)?.label ?? filed.habitat;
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