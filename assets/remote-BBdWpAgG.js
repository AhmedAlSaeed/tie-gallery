var e=`import { assume } from '@tiekit/core';
import type { QuestionKey } from './data';
import { closePaper, markPaper, openPaper, type MarkReply } from './server';

const wire = <T>(value: T): T => assume<T>(JSON.parse(JSON.stringify(value)));

export const openSitting = async (): Promise<string> => openPaper();

export const closeSitting = async (sittingId: string): Promise<void> => closePaper(sittingId);

export const gradePaper = async (
  sittingId: string,
  input: { readonly answers: { id: QuestionKey; answer?: number }[] },
): Promise<MarkReply> => wire(await markPaper(sittingId, input));
`;export{e as default};