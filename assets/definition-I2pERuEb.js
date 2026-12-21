var e=`import * as v from 'valibot';
import { token } from '@tiekit/form/registry';
import { tie } from './registry';

export const ROUND = token<string>('vault-round');

export const vaultBase = tie
  .fields([
    {
      key: 'answer',
      type: 'text',
      id: 'vlt-answer',
      required: true,
      schema: v.pipe(
        v.string('Enter an answer before turning the tumbler.'),
        v.check((value) => value.trim() !== '', 'Enter an answer before turning the tumbler.'),
      ),
      props: { label: 'Your answer' },
    },
  ])
  .defaults({ answer: '' });
`;export{e as default};