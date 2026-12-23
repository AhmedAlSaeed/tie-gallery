var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [paletteTie, PaletteForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => (await import('./fields')).PaletteFrame,
    inline: async () => (await import('./fields')).PaletteFieldset,
    check: async () => (await import('./fields')).PaletteCheckFrame,
    text: fieldKind('string', async () => (await import('./fields')).PaletteText),
    radio: fieldKind('string', async () => (await import('./fields')).PaletteHarmony),
    select: fieldKind('string', async () => (await import('./fields')).PaletteSelect),
    checkbox: fieldKind('boolean', async () => (await import('./fields')).PaletteAnchor),
  },
  vendors: [valibot],
  showErrors: 'submit',
});

type PaletteScope = typeof paletteTie extends Tie<infer Scope> ? Scope : never;

export const paletteField = vendorField<PaletteScope>(valibot);
`;export{e as default};