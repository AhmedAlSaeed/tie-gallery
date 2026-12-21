var e=`export type Verdict =
  | { readonly kind: 'idle' }
  | { readonly kind: 'wrong'; readonly text: string; readonly counted: boolean }
  | {
      readonly kind: 'right';
      readonly award: number;
      readonly steps: readonly string[];
      readonly title: string;
    };

export type Solved = {
  readonly label: string;
  readonly award: number;
  readonly attempts: number;
  readonly answer: string;
};

export type AlgebraProblem = {
  readonly kind: 'algebra';
  readonly label: string;
  readonly prompt: string;
  readonly a: number;
  readonly b: number;
  readonly c: number;
};

export type GeometryProblem = {
  readonly kind: 'geometry';
  readonly label: string;
  readonly prompt: string;
  readonly a: number;
  readonly b: number;
};

export type FractionProblem = {
  readonly kind: 'fractions';
  readonly label: string;
  readonly prompt: string;
  readonly a: number;
  readonly b: number;
  readonly d1: number;
  readonly d2: number;
};

export type SequenceProblem = {
  readonly kind: 'sequence';
  readonly label: string;
  readonly prompt: string;
  readonly terms: readonly number[];
};

export type Problem = AlgebraProblem | GeometryProblem | FractionProblem | SequenceProblem;

export const unitOf = (problem: Problem): string => {
  if (problem.kind === 'algebra') return 'x =';
  if (problem.kind === 'geometry') return '°';
  if (problem.kind === 'fractions') return 'a / b';
  return 'next';
};

export const placeholderOf = (problem: Problem): string => {
  if (problem.kind === 'fractions') return 'e.g. 3/4';
  if (problem.kind === 'geometry') return 'e.g. 60';
  if (problem.kind === 'algebra') return 'e.g. 5';
  return 'e.g. 17';
};

export const ratingFor = (value: number): string => {
  if (value >= 90) return 'Master Escaper';
  if (value >= 70) return "Dean's List";
  if (value >= 45) return 'Hall Pass';
  return 'Tumbler Apprentice';
};

export const wrongOf = (value: Verdict): Extract<Verdict, { kind: 'wrong' }> | undefined =>
  value.kind === 'wrong' ? value : undefined;

export const rightOf = (value: Verdict): Extract<Verdict, { kind: 'right' }> | undefined =>
  value.kind === 'right' ? value : undefined;

export const algebraOf = (problem: Problem): AlgebraProblem | undefined =>
  problem.kind === 'algebra' ? problem : undefined;

export const geometryOf = (problem: Problem): GeometryProblem | undefined =>
  problem.kind === 'geometry' ? problem : undefined;

export const fractionsOf = (problem: Problem): FractionProblem | undefined =>
  problem.kind === 'fractions' ? problem : undefined;

export const sequenceOf = (problem: Problem): SequenceProblem | undefined =>
  problem.kind === 'sequence' ? problem : undefined;
`;export{e as default};