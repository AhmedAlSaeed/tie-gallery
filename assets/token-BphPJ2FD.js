var e=`import { token } from '@tiekit/form/registry';
import type { Ingredient, Step } from './schema';

export interface Table {
  readonly served: boolean;
  readonly ingredients: readonly Ingredient[];
  readonly steps: readonly Step[];
  readonly seat: (index: number, element: Element) => void;
}

export const TABLE = token<Table>('table');
`;export{e as default};