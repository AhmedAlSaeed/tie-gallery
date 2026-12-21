var e=`import { assume } from '@tiekit/core';
import { attempt, closeRound, openRound, type Opened, type Reply } from './server';

const wire = <T>(value: T): T => assume<T>(JSON.parse(JSON.stringify(value)));

export const openVault = async (): Promise<Opened> => wire(openRound());

export const turnTumbler = async (roundId: string, answer: string): Promise<Reply> =>
  wire(await attempt(roundId, { answer }));

export const closeVault = async (roundId: string): Promise<void> => closeRound(roundId);
`;export{e as default};