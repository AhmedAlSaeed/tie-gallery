var e=`export const SECONDS = 20;
export const LONGEST = 40;

export const PLAYERS = [
  { value: 'Ace', label: 'Ace', color: '#ff4d6d' },
  { value: 'Spark', label: 'Spark', color: '#ffd21f' },
  { value: 'Comet', label: 'Comet', color: '#3fd6ff' },
  { value: 'Pebble', label: 'Pebble', color: '#7dff8a' },
] as const;

export const toneOf = (name: string): string =>
  PLAYERS.find((player) => player.value === name)?.color ?? '#ffffff';

const spin = (seed: number): (() => number) => {
  let state = (seed * 2654435761) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
};

const between = (roll: () => number, low: number, high: number): number =>
  low + Math.floor(roll() * (high - low + 1));

export const questionAt = (seed: number, index: number) => {
  const roll = spin(seed * 101 + index);
  const reach = Math.min(9, 4 + Math.floor(index / 3));
  const a = between(roll, 2, reach + 1);
  const b = between(roll, 3, reach + 2);
  const kind = between(roll, 0, 3);
  const [text, right] =
    kind === 0
      ? [\`\${a}×\${b}\`, a * b]
      : kind === 1
        ? [\`\${a * b}÷\${a}\`, b]
        : kind === 2
          ? [\`\${a * 6 + b}+\${b * 4}\`, a * 6 + b * 5]
          : [\`\${b * 9}−\${a * 3}\`, b * 9 - a * 3];
  const picks = new Set([right]);
  while (picks.size < 4) {
    const near = right + between(roll, -6, 9);
    if (near > 0) picks.add(near);
  }
  const options = [...picks]
    .map((value) => ({ value, order: roll() }))
    .sort((one, two) => one.order - two.order)
    .map(({ value }) => String(value));
  return { text, right: String(right), options };
};

export const tally = (seed: number, picks: readonly string[]) => {
  let score = 0;
  let streak = 0;
  let best = 0;
  let hits = 0;
  picks.forEach((pick, index) => {
    if (pick === questionAt(seed, index).right) {
      streak += 1;
      hits += 1;
      score += 100 * Math.min(streak, 8);
      best = Math.max(best, streak);
    } else streak = 0;
  });
  return { score, streak, best, hits };
};

const RANKS = [
  { from: 9000, name: 'THUNDER GOD' },
  { from: 5000, name: 'STORM RIDER' },
  { from: 2500, name: 'LIVE WIRE' },
  { from: 800, name: 'SPARK PLUG' },
  { from: 0, name: 'STATIC' },
] as const;

export const rankOf = (score: number): string =>
  RANKS.find((rank) => score >= rank.from)?.name ?? 'STATIC';

export const scorecard = (round: {
  readonly player: string;
  readonly seed: number;
  readonly answers: readonly { readonly pick: string }[];
}) => {
  const picks = round.answers.map((row) => row.pick);
  const { score, best, hits } = tally(round.seed, picks);
  const missed = picks.flatMap((pick, index) => {
    const question = questionAt(round.seed, index);
    return pick === question.right ? [] : [{ text: question.text, right: question.right, pick }];
  });
  return {
    player: round.player,
    score,
    best,
    hits,
    asked: picks.length,
    rank: rankOf(score),
    missed,
  };
};
`;export{e as default};