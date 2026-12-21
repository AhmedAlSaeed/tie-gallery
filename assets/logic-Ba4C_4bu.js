var e=`import type { InferOutput } from 'valibot';
import type { trail } from '../Terrain';
import {
  difficulties,
  routes,
  seasons,
  type Difficulty,
  type Permit,
  type Point,
  type RouteOption,
  type Season,
} from './data';

const buildContour = (
  cx: number,
  cy: number,
  base: number,
  step: number,
  count: number,
  seed: number,
  scaleX: number,
  scaleY: number,
): string[] => {
  const paths: string[] = [];
  for (let level = 0; level < count; level += 1) {
    const radius = base + level * step;
    let path = '';
    for (let degree = 0; degree <= 360; degree += 10) {
      const rad = (degree * Math.PI) / 180;
      const wobble =
        1 +
        0.13 * Math.sin(rad * 3 + seed + level * 0.35) +
        0.07 * Math.cos(rad * 2 - seed * 0.5 + level * 0.4);
      const x = cx + Math.cos(rad) * radius * scaleX * wobble + Math.sin(rad * 2 + seed) * 4;
      const y = cy + Math.sin(rad) * radius * scaleY * wobble + Math.cos(rad * 3 + level) * 3;
      path += \`\${degree === 0 ? 'M' : 'L'} \${x.toFixed(1)} \${y.toFixed(1)} \`;
    }
    paths.push(\`\${path}Z\`);
  }
  return paths;
};

export const contours = [
  ...buildContour(240, 198, 26, 19, 11, 1.4, 1.28, 0.86),
  ...buildContour(104, 112, 12, 11, 5, 4.2, 1.16, 0.8),
];

export const trailPath = (points: readonly Point[]): string =>
  points.map((point, index) => \`\${index === 0 ? 'M' : 'L'} \${point[0]} \${point[1]}\`).join(' ');

export const pointAlong = (
  points: readonly Point[],
  fraction: number,
): { x: number; y: number } => {
  const lengths: number[] = [];
  let total = 0;
  for (let index = 1; index < points.length; index += 1) {
    const start = points[index - 1]!;
    const end = points[index]!;
    const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
    lengths.push(length);
    total += length;
  }
  let target = Math.max(0, Math.min(1, fraction)) * total;
  for (let index = 1; index < points.length; index += 1) {
    const start = points[index - 1]!;
    const end = points[index]!;
    const length = lengths[index - 1]!;
    if (target <= length || index === points.length - 1) {
      const t = length === 0 ? 0 : Math.max(0, Math.min(1, target / length));
      return {
        x: start[0] + (end[0] - start[0]) * t,
        y: start[1] + (end[1] - start[1]) * t,
      };
    }
    target -= length;
  }
  return { x: points[0]?.[0] ?? 0, y: points[0]?.[1] ?? 0 };
};

export const routeById = (id: string): RouteOption =>
  routes.find((item) => item.id === id) ?? routes[0]!;

export const difficultyById = (id: string): Difficulty =>
  difficulties.find((item) => item.id === id) ?? difficulties[1]!;

export const seasonById = (id: string): Season =>
  seasons.find((item) => item.id === id) ?? seasons[2]!;

export const trailStats = (
  distance: number,
  elevation: number,
  party: number,
  difficultyId: string,
  seasonId: string,
) => {
  const hours =
    (distance / 4.2 + elevation / 600) *
    difficultyById(difficultyId).factor *
    (seasonId === 'winter' ? 1.08 : 1);
  const minutes = Math.round(hours * 60);
  const water = Math.max(
    0.5,
    Math.round((distance * 0.16 + (elevation / 1000) * 0.45) * party * 10) / 10,
  );
  const calories = Math.round((distance * 65 + elevation * 0.22) * party);
  const grade = ((elevation / (distance * 1000)) * 100).toFixed(1);
  return {
    time: \`\${Math.floor(minutes / 60)}h \${String(minutes % 60).padStart(2, '0')}m\`,
    water: \`\${water.toFixed(1)} L\`,
    calories,
    grade: \`\${grade}%\`,
  };
};

const gearFor = (
  seasonId: string,
  difficultyId: string,
  distance: number,
  elevation: number,
): string[] => {
  const list = ['Map + compass', 'First-aid kit'];
  if (distance >= 12) list.push('Headlamp');
  if (elevation >= 800 || difficultyId === 'alpine') list.push('Trekking poles');
  if (seasonId === 'winter') list.push('Insulated layer', 'Emergency blanket');
  else if (seasonId === 'summer') list.push('Sun hat', 'Extra water');
  else list.push('Rain shell');
  if (difficultyId === 'alpine') list.push('Helmet');
  if (distance >= 20) list.push('Bivy sack');
  return list;
};

const permitCode = (hiker: string, routeId: string, seasonId: string): string => {
  let hash = 29;
  for (const character of \`\${hiker}:\${routeId}:\${seasonId}\`) {
    hash = (hash * 47 + character.charCodeAt(0)) % 9973;
  }
  return \`TRL-\${routeId.slice(0, 3).toUpperCase()}-\${String(hash).padStart(4, '0')}\`;
};

type PermitInput = InferOutput<typeof trail> & { readonly stats: ReturnType<typeof trailStats> };

export const issuePermit = (input: PermitInput): Permit => {
  const route = routeById(input.route);
  const difficulty = difficultyById(input.difficulty);
  const season = seasonById(input.season);
  const hiker = input.hiker.trim();
  return {
    code: permitCode(hiker, route.id, season.id),
    hiker,
    route,
    distance: input.distance,
    elevation: input.elevation,
    party: input.party,
    difficulty,
    season,
    ...input.stats,
    gear: gearFor(season.id, difficulty.id, input.distance, input.elevation),
  };
};
`;export{e as default};