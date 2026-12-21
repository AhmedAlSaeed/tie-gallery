var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';

export function TerrainGrid(props: {
  readonly props: { readonly columns?: number };
  readonly children: JSX.Element;
}): JSX.Element {
  return (
    <div data-tie-grid="" data-columns={props.props.columns}>
      {props.children}
    </div>
  );
}
`;export{e as default};