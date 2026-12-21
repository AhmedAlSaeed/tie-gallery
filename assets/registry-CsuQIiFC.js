var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [paletteTie, PaletteForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).PaletteFrame }),
    inline: async () => ({ default: (await import('./fields')).PaletteFieldset }),
    check: async () => ({ default: (await import('./fields')).PaletteCheckFrame }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).PaletteText })),
    radio: fieldKind('string', async () => ({
      default: (await import('./fields')).PaletteHarmony,
    })),
    select: fieldKind('string', async () => ({
      default: (await import('./fields')).PaletteSelect,
    })),
    checkbox: fieldKind('boolean', async () => ({
      default: (await import('./fields')).PaletteAnchor,
    })),
  },
  vendors: [valibot],
  showErrors: 'submit',
});

type PaletteScope = typeof paletteTie extends Tie<infer Scope> ? Scope : never;

export const paletteField = vendorField<PaletteScope>(valibot);
`;export{e as default};