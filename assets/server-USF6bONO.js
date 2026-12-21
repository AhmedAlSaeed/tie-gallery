var e=`import type { FormIssue } from '@tiekit/form';
import { submit } from '@tiekit/form/server';
import { ASSESS_CODES, assessIssue } from '../../plugins/assess';
import { token } from '@tiekit/form/registry';
import { vaultBase } from './definition';
import type {
  AlgebraProblem,
  FractionProblem,
  GeometryProblem,
  Problem,
  SequenceProblem,
  Solved,
} from './logic';

type Secret = { readonly answer: string; readonly hint: string; readonly steps: readonly string[] };
type Sealed<P> = P & Secret;
type FractionKey = {
  readonly numerator: number;
  readonly denominator: number;
  readonly reducedNum: number;
  readonly reducedDen: number;
};
type GeometryKey = { readonly c: number };
type SequenceKey = { readonly start: number; readonly step: number };
type SealedProblem =
  | Sealed<AlgebraProblem>
  | (Sealed<GeometryProblem> & GeometryKey)
  | (Sealed<FractionProblem> & FractionKey)
  | (Sealed<SequenceProblem> & SequenceKey);

const randInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pickOne = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)]!;

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

const shuffle = <T>(items: readonly T[]): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
};

const makeAlgebra = (): Sealed<AlgebraProblem> => {
  const a = randInt(2, 5);
  const x = randInt(2, 9);
  const b = randInt(1, 9);
  const c = a * x + b;
  return {
    kind: 'algebra',
    label: 'Algebra · Balance',
    prompt: \`A brass scale balances \${a}x + \${b} against \${c}. What is x?\`,
    hint: \`Keep both pans level: remove \${b} from each side, then split the x-blocks evenly.\`,
    answer: String(x),
    a,
    b,
    c,
    steps: [
      \`Subtract \${b} from both sides: \${a}x = \${c - b}.\`,
      \`Divide both sides by \${a}: x = \${x}.\`,
      \`Check: \${a}·\${x} + \${b} = \${c}.\`,
    ],
  };
};

const makeGeometry = (): Sealed<GeometryProblem> & GeometryKey => {
  let a = randInt(8, 15) * 5;
  let b = randInt(8, 15) * 5;
  while (a + b > 145 || a + b < 95) {
    a = randInt(8, 15) * 5;
    b = randInt(8, 15) * 5;
  }
  const c = 180 - a - b;
  return {
    kind: 'geometry',
    label: 'Geometry · Angles',
    prompt: \`Two angles of a triangle measure \${a}° and \${b}°. Find the third angle.\`,
    hint: 'The three interior angles of any triangle add up to 180°.',
    answer: String(c),
    a,
    b,
    c,
    steps: [
      \`The interior angles of a triangle sum to 180°.\`,
      \`\${a}° + \${b}° = \${a + b}°, so the third angle is 180° − \${a + b}° = \${c}°.\`,
      \`Check: \${a}° + \${b}° + \${c}° = 180°.\`,
    ],
  };
};

const makeFractions = (): Sealed<FractionProblem> & FractionKey => {
  for (;;) {
    const d1 = pickOne([2, 3, 4, 5] as const);
    const k = pickOne([2, 3] as const);
    const d2 = d1 * k;
    const a = randInt(1, d1 - 1);
    const first = a * k;
    const maxB = d2 - first - 1;
    if (maxB < 1) continue;
    const b = randInt(1, maxB);
    const numerator = first + b;
    const g = gcd(numerator, d2);
    const reducedNum = numerator / g;
    const reducedDen = d2 / g;
    const simplifyStep =
      g === 1
        ? \`\${numerator}/\${d2} is already in simplest form: \${reducedNum}/\${reducedDen}.\`
        : \`Divide top and bottom by \${g}: \${numerator}/\${d2} = \${reducedNum}/\${reducedDen}.\`;
    return {
      kind: 'fractions',
      label: 'Fractions · Sum',
      prompt: \`Add \${a}/\${d1} + \${b}/\${d2}. Give the answer in simplest form.\`,
      hint: \`Rewrite both fractions over the common denominator \${d2}, then add the numerators.\`,
      answer: \`\${reducedNum}/\${reducedDen}\`,
      a,
      b,
      d1,
      d2,
      numerator,
      denominator: d2,
      reducedNum,
      reducedDen,
      steps: [
        \`Rewrite \${a}/\${d1} with denominator \${d2}: \${first}/\${d2}.\`,
        \`Add the numerators: \${first}/\${d2} + \${b}/\${d2} = \${numerator}/\${d2}.\`,
        simplifyStep,
      ],
    };
  }
};

const makeSequence = (): Sealed<SequenceProblem> & SequenceKey => {
  const start = randInt(2, 9);
  const step = randInt(2, 7);
  const count = pickOne([4, 5] as const);
  const terms = Array.from({ length: count }, (_, index) => start + step * index);
  const last = terms[terms.length - 1]!;
  const next = last + step;
  return {
    kind: 'sequence',
    label: 'Sequence · Steps',
    prompt: \`A brass counter ticks \${terms.join(', ')}. What number comes next?\`,
    hint: \`Measure the jump from one term to the next. The same jump repeats.\`,
    answer: String(next),
    start,
    step,
    terms,
    steps: [
      \`Find the jump between terms: \${terms[1]} − \${terms[0]} = \${step}.\`,
      \`Each term adds \${step}.\`,
      \`\${last} + \${step} = \${next}.\`,
    ],
  };
};

const generateRound = (): SealedProblem[] =>
  shuffle([makeAlgebra(), makeGeometry(), makeFractions(), makeSequence()]);

const checkAnswer = (problem: SealedProblem, raw: string): 'correct' | 'wrong' | 'format' => {
  const text = raw.trim().replace(/\\s+/g, '').replace(/°$/, '');
  if (problem.kind === 'fractions') {
    const match = /^(\\d+)\\/(\\d+)$/.exec(text);
    if (!match) return 'format';
    const numerator = Number(match[1]);
    const denominator = Number(match[2]);
    if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || denominator === 0)
      return 'format';
    if (gcd(numerator, denominator) !== 1) return 'format';
    return numerator * problem.denominator === problem.numerator * denominator
      ? 'correct'
      : 'wrong';
  }
  if (!/^-?\\d+$/.test(text)) return 'format';
  return Number(text) === Number(problem.answer) ? 'correct' : 'wrong';
};

export type Right = {
  readonly award: number;
  readonly wrongs: number;
  readonly steps: readonly string[];
  readonly label: string;
  readonly answer: string;
  readonly score: number;
  readonly stage: number;
};

export type Opened = { readonly roundId: string; readonly problems: readonly Problem[] };

export type Reply =
  | { readonly ok: true; readonly result: Right }
  | { readonly ok: false; readonly issues: readonly FormIssue[] };

type Round = {
  readonly problems: readonly SealedProblem[];
  stage: number;
  wrongs: number;
  score: number;
  records: Solved[];
};

const SEAL = token<{ readonly problem: SealedProblem; readonly wrongs: number }>('vault-seal');

const rounds = new Map<string, Round>();

const publicOf = (problem: SealedProblem): Problem => {
  switch (problem.kind) {
    case 'algebra':
      return {
        kind: 'algebra',
        label: problem.label,
        prompt: problem.prompt,
        a: problem.a,
        b: problem.b,
        c: problem.c,
      };
    case 'geometry':
      return {
        kind: 'geometry',
        label: problem.label,
        prompt: problem.prompt,
        a: problem.a,
        b: problem.b,
      };
    case 'fractions':
      return {
        kind: 'fractions',
        label: problem.label,
        prompt: problem.prompt,
        a: problem.a,
        b: problem.b,
        d1: problem.d1,
        d2: problem.d2,
      };
    case 'sequence':
      return {
        kind: 'sequence',
        label: problem.label,
        prompt: problem.prompt,
        terms: problem.terms,
      };
  }
};

export const openRound = (): Opened => {
  const roundId = crypto.randomUUID();
  const problems = generateRound();
  rounds.set(roundId, { problems, stage: 0, wrongs: 0, score: 0, records: [] });
  return { roundId, problems: problems.map(publicOf) };
};

export const closeRound = (roundId: string): void => {
  rounds.delete(roundId);
};

const FORMAT_TEXT = (problem: SealedProblem): string =>
  problem.kind === 'fractions'
    ? 'Reduce the fraction to simplest form and use a slash, like 3/4.'
    : 'Write the answer as a whole number, like 12.';

const awardFor = (wrongTries: number): number =>
  wrongTries === 0 ? 25 : wrongTries === 1 ? 15 : 10;

const gradable = vaultBase
  .actions({
    unlock: (value, { inject }) => {
      const seal = inject(SEAL);
      if (seal === undefined) throw new TypeError('The vault seal is not provided.');
      const verdict = checkAnswer(seal.problem, value.answer);
      if (verdict === 'format') {
        return {
          issues: [
            assessIssue(
              'answer',
              ASSESS_CODES.format,
              FORMAT_TEXT(seal.problem),
              false,
              seal.wrongs,
            ),
          ],
        };
      }
      if (verdict === 'wrong') {
        return {
          issues: [
            assessIssue('answer', ASSESS_CODES.wrong, seal.problem.hint, true, seal.wrongs + 1),
          ],
        };
      }
      return {
        award: awardFor(seal.wrongs),
        wrongs: seal.wrongs,
        steps: seal.problem.steps,
        label: seal.problem.label,
        answer: seal.problem.answer,
      };
    },
  })
  .build();

export const attempt = async (
  roundId: string,
  input: { readonly answer: string },
): Promise<Reply> => {
  const round = rounds.get(roundId);
  const problem = round?.problems[round.stage];
  if (round === undefined || problem === undefined) {
    return {
      ok: false,
      issues: [
        assessIssue(
          '',
          ASSESS_CODES.expired,
          'This vault session is over. Start a new vault.',
          false,
          0,
        ),
      ],
    };
  }
  const outcome = await submit(gradable, input, {
    action: 'unlock',
    provide: SEAL.is({ problem, wrongs: round.wrongs }),
  });
  if (!outcome.ok) {
    if (outcome.issues.some((issue) => issue.code === ASSESS_CODES.wrong)) round.wrongs += 1;
    return { ok: false, issues: outcome.issues };
  }
  const { award, wrongs, steps, label, answer } = outcome.result;
  round.score += award;
  round.records.push({ label, award, attempts: wrongs, answer });
  const stage = round.stage;
  round.stage += 1;
  round.wrongs = 0;
  return { ok: true, result: { award, wrongs, steps, label, answer, score: round.score, stage } };
};
`;export{e as default};