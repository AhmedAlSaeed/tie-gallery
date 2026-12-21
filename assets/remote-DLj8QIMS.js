var e=`import { assume } from '@tiekit/core';
import type { GateId } from './logic';
import {
  closeBench,
  install,
  openBench,
  revealHint,
  type InstallReply,
  type Tally,
} from './server';

const wire = <T>(value: T): T => assume<T>(JSON.parse(JSON.stringify(value)));

export const openRobotBench = async (): Promise<string> => openBench();

export const closeRobotBench = async (sessionId: string): Promise<void> => closeBench(sessionId);

export const installGate = async (
  sessionId: string,
  input: { readonly gate: GateId; readonly inputA: boolean; readonly inputB: boolean },
): Promise<InstallReply> => wire(await install(sessionId, input));

export const askHint = async (
  sessionId: string,
): Promise<{ readonly hint: string; readonly tally: Tally } | undefined> => {
  const result = revealHint(sessionId);
  return result === undefined ? undefined : wire(result);
};
`;export{e as default};