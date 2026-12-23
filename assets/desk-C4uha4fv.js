var e=`import type { Accessor } from 'solid-js';
import { token } from '@tiekit/form/registry';

export interface DeckDesk {
  readonly current: Accessor<number>;
  readonly flipped: Accessor<boolean>;
  readonly show: (index: number) => void;
  readonly flip: (side?: boolean) => void;
}

export const DESK = token<DeckDesk>('deck-desk');
`;export{e as default};