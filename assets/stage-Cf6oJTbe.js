var e=`import type { Accessor } from 'solid-js';
import { token } from '@tiekit/form/registry';

export interface QueueStage {
  readonly visible: Accessor<readonly number[]>;
  readonly hero: Accessor<number | undefined>;
  readonly scene: Accessor<string>;
}

export const STAGE = token<QueueStage>('queue-stage');
`;export{e as default};