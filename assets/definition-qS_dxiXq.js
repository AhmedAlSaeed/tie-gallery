var e=`import * as v from 'valibot';
import { NOTE_LIMIT, QUESTION_BANK, SURVEY_IDS } from './data';
import { answeredCount, profileOf } from './logic';
import { surveyTie } from './registry';

export const answerSchema = v.object({
  id: v.picklist(SURVEY_IDS),
  answer: v.optional(v.string()),
});

export const survey = surveyTie
  .fields([
    {
      key: 'answers',
      type: 'list',
      props: { items: QUESTION_BANK, itemKey: 'id', itemText: 'legend' },
      schema: v.array(answerSchema),
      fields: [
        { key: 'id', type: 'text', required: true, hidden: true },
        { key: 'answer', type: 'question' },
      ],
    },
  ])
  .states(({ value: { answers }, computed }) => ({
    answered: { value: computed(() => answeredCount(answers())) },
    'answers[].answer': {
      check: (answer) => {
        const question = answers.row.item;
        if (question.kind === 'choice') {
          return question.options.some((option) => option.id === answer)
            ? undefined
            : question.missing;
        }
        return (answer?.length ?? 0) > NOTE_LIMIT
          ? \`Keep the note to \${NOTE_LIMIT} characters.\`
          : undefined;
      },
    },
  }))
  .actions({
    profile: (value) => profileOf(value.answers),
  })
  .build();
`;export{e as default};