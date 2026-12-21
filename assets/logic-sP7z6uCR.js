var e=`import { FUELS, OUTCOMES, STYLES, SURVEY_IDS } from './data';

import type { InferOutput } from 'valibot';
import type { answerSchema } from './definition';

type SurveyAnswer = InferOutput<typeof answerSchema>;

const labelOf = (
  list: readonly { readonly id: string; readonly label: string }[],
  id: string,
): string => list.find((item) => item.id === id)?.label ?? id;

const answerOf = (answers: readonly Partial<SurveyAnswer>[], id: SurveyAnswer['id']): string =>
  answers.find((row) => row.id === id)?.answer ?? '';

export const profileOf = (answers: readonly SurveyAnswer[]) => {
  const fuel = answerOf(answers, 'fuel');
  const style = answerOf(answers, 'style');
  const outcome = OUTCOMES[\`\${fuel}|\${style}\`] ?? OUTCOMES['coffee|focus']!;
  return {
    title: outcome.title,
    blurb: outcome.blurb,
    fuel: labelOf(FUELS, fuel),
    style: labelOf(STYLES, style),
    note: answerOf(answers, 'note').trim(),
  };
};

export const answeredCount = (answers: readonly Partial<SurveyAnswer>[] | undefined): number =>
  SURVEY_IDS.filter((id) => answerOf(answers ?? [], id).trim() !== '').length;
`;export{e as default};