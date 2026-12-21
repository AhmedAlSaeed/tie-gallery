var e=`import type { FormIssue } from '@tiekit/form';
import { token } from '@tiekit/form/registry';
import { submit } from '@tiekit/form/server';
import { ASSESS_CODES, assessIssue } from '../../plugins/assess';
import { robotBase } from './definition';
import { scoreFor, starsFor, wrongFeedback, type GateId } from './logic';

const KEY: readonly { readonly solution: GateId; readonly hint: string }[] = [
  {
    solution: 'XOR',
    hint: 'XOR is exclusive OR: it lights when one input is ON and the other is OFF. When both are ON, it shuts off.',
  },
  {
    solution: 'AND',
    hint: 'AND waits for both switches. It only lights on the bottom row: A ON and B ON.',
  },
  {
    solution: 'OR',
    hint: 'Inclusive OR lights when at least one input is ON, including when both are ON.',
  },
];

export type Tally = {
  readonly wrongs: number;
  readonly hints: number;
  readonly score: number;
  readonly stars: number;
};

export type Installed = { readonly stage: number; readonly won: boolean; readonly tally: Tally };

export type InstallReply =
  | { readonly ok: true; readonly result: Installed }
  | { readonly ok: false; readonly issues: readonly FormIssue[] };

type Session = { stage: number; wrongs: number; hints: number };

const sessions = new Map<string, Session>();

const BENCH = token<{ readonly session: Session }>('robot-bench');

const tallyOf = (session: Session): Tally => {
  const score = scoreFor(session.wrongs, session.hints);
  return { wrongs: session.wrongs, hints: session.hints, score, stars: starsFor(score) };
};

export const openBench = (): string => {
  const sessionId = crypto.randomUUID();
  sessions.set(sessionId, { stage: 0, wrongs: 0, hints: 0 });
  return sessionId;
};

export const closeBench = (sessionId: string): void => {
  sessions.delete(sessionId);
};

const graded = robotBase
  .actions({
    install: (value, { inject }) => {
      const bench = inject(BENCH);
      if (bench === undefined) throw new TypeError('The robot bench is not provided.');
      const { session } = bench;
      const key = KEY[session.stage];
      if (key === undefined) throw new TypeError('The robot is already repaired.');
      if (value.gate !== key.solution) {
        const feedback = wrongFeedback(value.gate, session.stage);
        return {
          issues: [
            assessIssue('gate', ASSESS_CODES.wrong, feedback.text, true, session.wrongs + 1),
          ],
        };
      }
      return { gate: value.gate };
    },
  })
  .build();

export const install = async (
  sessionId: string,
  input: { readonly gate: GateId; readonly inputA: boolean; readonly inputB: boolean },
): Promise<InstallReply> => {
  const session = sessions.get(sessionId);
  if (session === undefined || session.stage >= KEY.length) {
    return {
      ok: false,
      issues: [assessIssue('', ASSESS_CODES.expired, 'This bench session is over.', false, 0)],
    };
  }
  const outcome = await submit(graded, input, {
    action: 'install',
    provide: BENCH.is({ session }),
  });
  if (!outcome.ok) {
    if (outcome.issues.some((issue) => issue.code === ASSESS_CODES.wrong)) session.wrongs += 1;
    return { ok: false, issues: outcome.issues };
  }
  session.stage += 1;
  return {
    ok: true,
    result: { stage: session.stage, won: session.stage >= KEY.length, tally: tallyOf(session) },
  };
};

export const revealHint = (
  sessionId: string,
): { readonly hint: string; readonly tally: Tally } | undefined => {
  const session = sessions.get(sessionId);
  const key = session === undefined ? undefined : KEY[session.stage];
  if (session === undefined || key === undefined) return undefined;
  session.hints += 1;
  return { hint: key.hint, tally: tallyOf(session) };
};
`;export{e as default};