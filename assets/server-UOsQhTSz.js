var e=`import type { FormIssue } from '@tiekit/form';
import { token } from '@tiekit/form/registry';
import { submit } from '@tiekit/form/server';
import { ASSESS_CODES, assessIssue } from '../../plugins/assess';
import { paperBase } from './definition';
import { G, QUESTIONS, type Marked, type QuestionKey, type Verdict } from './data';

const EXAM = {
  mass: 0.9,
  stiffness: 45,
  newMass: 1.6,
  g: G,
} as const;

const SITTING = token<{ readonly attempt: number }>('spring-sitting');

const sittings = new Map<string, { attempts: number }>();

export const openPaper = (): string => {
  const sittingId = crypto.randomUUID();
  sittings.set(sittingId, { attempts: 0 });
  return sittingId;
};

export const closePaper = (sittingId: string): void => {
  sittings.delete(sittingId);
};

type Key = {
  readonly expected: number;
  readonly expectedDisplay: string;
  readonly derivation: string;
  readonly correct: string;
  readonly low: string;
  readonly high: string;
};

export const KEYS: Readonly<Record<QuestionKey, Key>> = {
  q1: {
    expected: ((EXAM.mass * EXAM.g) / EXAM.stiffness) * 100,
    expectedDisplay: '19.6',
    derivation: 'x = mg / k = (0.90 × 9.8) / 45 = 8.82 / 45 = 0.196 m = 19.6 cm',
    correct:
      'Correct. At equilibrium the upward spring force kx balances the weight mg, so x = mg/k.',
    low: 'Too small. The load is mg, so divide by k and convert the result from metres to centimetres.',
    high: 'Too large. Hooke’s law gives x = mg/k; check that you multiplied by 100 to reach centimetres.',
  },
  q2: {
    expected: 2 * Math.PI * Math.sqrt(EXAM.mass / EXAM.stiffness),
    expectedDisplay: '0.889',
    derivation: 'T = 2π√(m/k) = 2π√(0.90/45) = 2π√0.0200 ≈ 2π × 0.1414 ≈ 0.889 s',
    correct:
      'Correct. For an ideal spring T = 2π√(m/k), independent of the amplitude of the oscillation.',
    low: 'Too short. Use T = 2π√(m/k) with the mass in kilograms and the stiffness in N/m.',
    high: 'Too long. The square root covers the whole ratio m/k, not just the mass.',
  },
  q3: {
    expected: 2 * Math.PI * Math.sqrt(EXAM.newMass / EXAM.stiffness),
    expectedDisplay: '1.185',
    derivation: 'T₂ = 2π√(m₂/k) = 2π√(1.60/45) = 2π√0.0356 ≈ 1.185 s',
    correct:
      'Correct. The stiffness stays the same, so the heavier mass raises the period by √(1.60/0.90).',
    low: 'Too short. Replace m with 1.60 kg but keep k = 45 N/m, then apply T = 2π√(m/k).',
    high: 'Too long. Only the mass changed; keep the same spring stiffness of 45 N/m.',
  },
};

const grader = paperBase
  .actions({
    grade: (value, { inject }) => {
      const attempt = inject(SITTING)?.attempt ?? 1;
      const verdicts: Verdict[] = QUESTIONS.map((question) => {
        const key = KEYS[question.id];
        const yours = value.answers.find((row) => row.id === question.id)?.answer ?? Number.NaN;
        const ok = Math.abs(yours - key.expected) <= key.expected * question.tolerance;
        return {
          id: question.id,
          ok,
          code: ok ? ASSESS_CODES.correct : ASSESS_CODES.wrong,
          yours,
          unit: question.unit,
          expectedDisplay: key.expectedDisplay,
          feedback: ok ? key.correct : yours < key.expected ? key.low : key.high,
          derivation: key.derivation,
        };
      });
      const score = verdicts.filter((verdict) => verdict.ok).length;
      return {
        verdicts,
        score,
        total: QUESTIONS.length,
        percent: Math.round((score / QUESTIONS.length) * 100),
        passed: score >= 2,
        attempt,
      } satisfies Marked;
    },
  })
  .build();

export type MarkReply =
  | { readonly ok: true; readonly result: Marked }
  | { readonly ok: false; readonly issues: readonly FormIssue[] };

export const markPaper = async (
  sittingId: string,
  input: { readonly answers: { id: QuestionKey; answer?: number }[] },
): Promise<MarkReply> => {
  const sitting = sittings.get(sittingId);
  if (sitting === undefined) {
    return {
      ok: false,
      issues: [
        assessIssue('', ASSESS_CODES.expired, 'This sitting is over. Reload the paper.', false, 0),
      ],
    };
  }
  sitting.attempts += 1;
  const outcome = await submit(grader, input, {
    action: 'grade',
    provide: SITTING.is({ attempt: sitting.attempts }),
  });
  if (!outcome.ok) return { ok: false, issues: outcome.issues };
  return { ok: true, result: outcome.result };
};
`;export{e as default};