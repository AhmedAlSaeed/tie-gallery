var e=`import * as v from 'valibot';
import { token } from '@tiekit/form/registry';
import { QUESTION_IDS, QUESTIONS } from './data';
import { springTie } from './registry';

export const SITTING = token<string>('spring-sitting-id');

export const paperBase = springTie.fields([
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
]);
`;export{e as default};