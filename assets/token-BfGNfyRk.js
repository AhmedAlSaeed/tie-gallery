var e=`import { token } from '@tiekit/form/registry';
import type { Flight } from './logic';
import type { Plan } from './schema';
import type { Sky } from './sim';

export interface Air {
  readonly plan: Plan;
  readonly flight: Flight;
  readonly sky: Sky;
}

export const AIR = token<Air>('air');
`;export{e as default};