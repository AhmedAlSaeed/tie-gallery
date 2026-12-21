var e=`import type { FormIssue } from '@tiekit/form';
import { assume } from '@tiekit/core';
import type { TiePlugin } from '@tiekit/form/plugins';

export const ASSESS_CODES = {
  wrong: 'assess.wrong',
  format: 'assess.format',
  expired: 'assess.expired',
  correct: 'assess.correct',
} as const;

export type AssessCode = (typeof ASSESS_CODES)[keyof typeof ASSESS_CODES];

export interface AssessOptions {
  readonly paths: readonly string[];
  readonly rubric: string;
}

export interface AssessFeedback {
  readonly code: AssessCode;
  readonly message: string;
  readonly counted: boolean;
  readonly wrongs: number;
}

export type AssessIssue = {
  readonly path: string;
  readonly source: 'server';
  readonly message: string;
  readonly code: AssessCode;
  readonly params: { readonly counted: boolean; readonly wrongs: number };
};

type Described = {
  readonly path: string;
  readonly props: { readonly description?: string | undefined };
};

const isDescribed = (node: unknown): node is Described =>
  typeof node === 'object' && node !== null && 'path' in node && 'props' in node;

export const assess =
  (options: AssessOptions): TiePlugin =>
  (node) => {
    const view: unknown = node;
    if (!isDescribed(view) || !options.paths.includes(view.path)) return node;
    if (view.props.description !== undefined) return node;
    return assume<typeof node>({ ...view, props: { ...view.props, description: options.rubric } });
  };

export const assessIssue = (
  path: string,
  code: AssessCode,
  message: string,
  counted: boolean,
  wrongs: number,
): AssessIssue => ({ path, source: 'server', message, code, params: { counted, wrongs } });

const codeOf = (value: string | undefined): AssessCode | undefined =>
  Object.values(ASSESS_CODES).find((known) => known === value);

export const feedbackOf = (
  issues: readonly FormIssue[],
  path: string,
): AssessFeedback | undefined => {
  for (const issue of issues) {
    const code = codeOf(issue.code);
    if (issue.path !== path || code === undefined) continue;
    const params: Readonly<Record<string, unknown>> = issue.params ?? {};
    const wrongs = params['wrongs'];
    return {
      code,
      message: issue.message,
      counted: params['counted'] === true,
      wrongs: typeof wrongs === 'number' ? wrongs : 0,
    };
  }
  return undefined;
};
`;export{e as default};