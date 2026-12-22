var e=`import { fieldKind, type HandlerContext } from '@tiekit/form';
import { zodVendor } from '@tiekit/form/zod';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields } from '@tiekit/kit-solid/fields';
export const coats = ['Lilac', 'Mint', 'Gold'].map((value) => ({ value, label: value }));

const searchCoats = (query: string, { setProp }: HandlerContext): void =>
  setProp(
    'options',
    coats.filter(({ value }) => value.toLowerCase().includes(query.toLowerCase())),
  );

export const [tie, TieForm] = tieRegistry({
  handlers: { searchCoats },
  fields: { ...fields, slider: fieldKind('number', () => import('../shared/Range')) },
  wrap: 'frame',
  vendors: [zodVendor],
});
`;export{e as default};