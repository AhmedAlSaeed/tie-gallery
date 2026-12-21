var e=`import type { AssessCode } from '../../plugins/assess';

export const QUESTION_IDS = ['q1', 'q2', 'q3'] as const;

export type QuestionKey = (typeof QUESTION_IDS)[number];

export type QuestionSpec = {
  readonly id: QuestionKey;
  readonly number: string;
  readonly title: string;
  readonly prompt: string;
  readonly unit: string;
  readonly tolerance: number;
};

export type Verdict = {
  readonly id: QuestionKey;
  readonly ok: boolean;
  readonly code: AssessCode;
  readonly yours: number;
  readonly unit: string;
  readonly expectedDisplay: string;
  readonly feedback: string;
  readonly derivation: string;
};

export type Answer = {
  readonly id: QuestionKey;
  readonly answer: number;
};

export type Marked = {
  readonly verdicts: readonly Verdict[];
  readonly score: number;
  readonly total: number;
  readonly percent: number;
  readonly passed: boolean;
  readonly attempt: number;
};

export const G = 9.8;

export const QUESTIONS: readonly QuestionSpec[] = [
  {
    id: 'q1',
    number: '01',
    title: 'Static extension',
    prompt: 'How far does the spring stretch at equilibrium? Give your answer in centimetres.',
    unit: 'cm',
    tolerance: 0.02,
  },
  {
    id: 'q2',
    number: '02',
    title: 'Period of oscillation',
    prompt:
      'The mass is displaced and released. What is the period of the resulting simple harmonic motion? Give your answer in seconds.',
    unit: 's',
    tolerance: 0.02,
  },
  {
    id: 'q3',
    number: '03',
    title: 'New mass on the same spring',
    prompt:
      'The 0.90 kg mass is replaced by a 1.60 kg mass on the same spring. What is the new period? Give your answer in seconds.',
    unit: 's',
    tolerance: 0.02,
  },
];
`;export{e as default};