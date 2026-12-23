var e=`import { assume } from '@tiekit/core';

export const artOf = <Art>(step: { readonly props?: unknown } | undefined): Art | undefined =>
  assume<Art | undefined>(step?.props);
`;export{e as default};