var e=`import type { FormIssue } from '@tiekit/form';
import { submit } from '@tiekit/form/server';
import { ASSESS_CODES, assessIssue } from '../../plugins/assess';
import { robotForm } from './definition';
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

export const install = async (
  sessionId: string,
  input: { readonly gate: GateId; readonly inputA: boolean; readonly inputB: boolean },
): Promise<InstallReply> => {
  const session = sessions.get(sessionId);
  const key = session === undefined ? undefined : KEY[session.stage];
  if (session === undefined || key === undefined) {
    return {
      ok: false,
      issues: [assessIssue('', ASSESS_CODES.expired, 'This bench session is over.', false, 0)],
    };
  }
  const outcome = await submit(
    robotForm,
    ({ gate }) => {
      if (gate === key.solution) return { gate };
      const { text } = wrongFeedback(gate, session.stage);
      return { issues: [assessIssue('gate', ASSESS_CODES.wrong, text, true, session.wrongs + 1)] };
    },
    input,
  );
  if (!outcome.ok) {
    if (outcome.issues.some((issue) => issue.code === ASSESS_CODES.wrong)) session.wrongs += 1;
    return outcome;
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