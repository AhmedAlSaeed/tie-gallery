var e=`import { fieldKind } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';
export const [tie, TieForm] = tieRegistry({
  fields: { ...fields, slider: fieldKind('number', () => import('../shared/Range')) },
  wrap: 'frame',
  vendors: [zodVendor],
});
`;export{e as default};