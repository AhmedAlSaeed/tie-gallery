var e=`/** @jsxImportSource @solidjs/web */
import { defineField, type NodeOf } from '@tiekit/form-solid/define-field';

export const TerrainGrid = defineField((f: NodeOf<{ readonly columns?: number }>) => {
  return (
    <div data-tie-grid="" data-columns={f.props.columns}>
      {f.children}
    </div>
  );
});
`;export{e as default};