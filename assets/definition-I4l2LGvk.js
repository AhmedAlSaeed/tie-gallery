var e=`import * as v from 'valibot';
import { QUESTION_IDS, QUESTIONS } from './data';
import { MARKING } from './exam';
import { springTie } from './registry';

export const paper = springTie
  .fields([
    {
      key: 'answers',
      type: 'list',
      props: { items: QUESTIONS, itemKey: 'id', itemText: 'title' },
      fields: [
        { key: 'id', type: 'text', required: true, hidden: true, schema: v.picklist(QUESTION_IDS) },
        {
          key: 'answer',
          type: 'question',
          schema: v.pipe(
            v.number('Enter an answer for this question.'),
            v.gtValue(0, 'Enter a positive number.'),
          ),
        },
      ],
    },
  ])
  .onEdit('answers[].answer', (_edit, { inject }) => inject(MARKING)?.clear())
  .build();
`;export{e as default};