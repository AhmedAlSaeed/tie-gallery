var e=`import { token } from '@tiekit/form/registry';
import type { QuestionKey, Verdict } from './data';

export type ExamMarks = {
  readonly verdicts: Readonly<Partial<Record<QuestionKey, Verdict>>>;
};

export const EXAM = token<ExamMarks>('spring-exam', { verdicts: {} });

export type Marking = {
  readonly clear: () => void;
};

export const MARKING = token<Marking>('spring-marking');
`;export{e as default};