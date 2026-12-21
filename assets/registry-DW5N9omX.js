var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { assess } from '../../plugins/assess';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

export const [tie, VaultForm] = tieRegistry({
  fields: {
    ...kitFields,
    text: fieldKind('string', async () => ({ default: (await import('./fields')).VaultAnswer })),
  },
  vendors: [valibotVendor()],
  plugins: [
    assess({
      paths: ['answer'],
      rubric: 'First try 25 · retry 15 · 10',
    }),
  ],
});
`;export{e as default};