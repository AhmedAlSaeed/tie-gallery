var e=`import type { Accessor } from 'solid-js';
import { token } from '@tiekit/form/registry';

export interface DeckDesk {
  readonly current: Accessor<number>;
  readonly flipped: Accessor<boolean>;
  readonly show: (index: number) => void;
  readonly flip: (side?: boolean) => void;
}

export const DESK = token<DeckDesk>('deck-desk');

export const GLIDE = { duration: 420, easing: 'cubic-bezier(0.2, 1.1, 0.4, 1)' } as const;
`;export{e as default};