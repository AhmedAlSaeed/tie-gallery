var e=`import { token } from '@tiekit/form/registry';
import type { Pour } from './data';
import type { Drink } from './logic';
import type { Mixer } from './sim';

export interface Bar {
  readonly pour: Pour;
  readonly drink: Drink;
  readonly name: string;
  readonly busy: boolean;
  readonly mixer: Mixer;
}

export const BAR = token<Bar>('bar');
`;export{e as default};