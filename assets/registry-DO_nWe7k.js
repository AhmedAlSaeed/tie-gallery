var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

export const [habitatTie, HabitatForm, habitatConfig] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => (await import('./fields')).HabitatFrame,
    text: kitFields.text,
    list: fieldKind('array', async () => (await import('./fields')).HabitatStickers),
    select: fieldKind('string', async () => (await import('./fields')).HabitatSelect),
  },
  section: async () => (await import('./fields')).HabitatTraySection,
  vendors: [valibotVendor()],
});
`;export{e as default};