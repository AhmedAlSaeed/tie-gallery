var e=`import { token } from '@tiekit/form/registry';
import { pip } from './data';
import type { Look } from './schema';
import { plateOf, type Plate } from './logic';

export interface Spirit {
  readonly look: Look;
  readonly plate: Plate;
  readonly pro: boolean;
  readonly pressed: number;
  readonly seen: (visible: boolean) => void;
}

export const SPIRIT = token<Spirit>('spirit', {
  look: pip,
  plate: plateOf(pip),
  pro: false,
  pressed: 0,
  seen: () => undefined,
});
`;export{e as default};