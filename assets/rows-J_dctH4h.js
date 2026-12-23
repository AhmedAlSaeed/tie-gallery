var e=`/** @jsxImportSource @solidjs/web */
import type { TieListExtras } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { Bowls } from './bowls';
import { Method } from './method';

export interface RowsProps {
  readonly label?: string;
  readonly look: 'bowls' | 'method';
}
export type RowsField = FieldOf<readonly unknown[], RowsProps> & TieListExtras;

export const Rows = defineField(
  (f: RowsField) => (f.props.look === 'method' ? <Method field={f} /> : <Bowls field={f} />),
  { wrap: 'none' },
);
`;export{e as default};