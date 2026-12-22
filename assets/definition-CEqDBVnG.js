var e=`import * as v from 'valibot';
import { token } from '@tiekit/form/registry';
import { GATES } from './logic';
import { tie } from './registry';

export const SESSION = token<string>('robot-session');

export const robotBase = tie
  .fields([
    {
      key: 'gate',
      type: 'select',
      schema: v.picklist(['AND', 'OR', 'XOR'], 'Choose AND, OR or XOR for this system.'),
      props: {
        label: 'Choose a gate',
        options: GATES.map((item) => ({ value: item.id, label: item.id })),
      },
    },
    { key: 'inputA', type: 'toggle', props: { label: 'Input A' } },
    { key: 'inputB', type: 'toggle', props: { label: 'Input B' } },
  ])
  .defaults({ inputA: false, inputB: false })
  .field('inputA', { type: 'toggle', on: { toggle: 'flip' } })
  .field('inputB', { type: 'toggle', on: { toggle: 'flip' } });
`;export{e as default};