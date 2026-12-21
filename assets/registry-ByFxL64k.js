var e=`import { fieldKind, vendorField, type Tie } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';

const valibot = valibotVendor();

export const [tie, TerrainForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    frame: async () => ({ default: (await import('./fields')).TerrainFrame }),
    inline: async () => ({ default: (await import('./fields')).TerrainFieldset }),
    text: fieldKind('string', async () => ({ default: (await import('./fields')).TerrainText })),
    number: fieldKind('number', async () => ({
      default: (await import('./fields')).TerrainNumber,
    })),
    slider: fieldKind('number', async () => ({
      default: (await import('./fields')).TerrainSlider,
    })),
    select: fieldKind('string', async () => ({
      default: (await import('./fields')).TerrainSelect,
    })),
    radio: fieldKind('string', async () => ({
      default: (await import('./fields')).TerrainDifficulty,
    })),

    grid: async () => ({ default: (await import('./nodes')).TerrainGrid }),
  },
  vendors: [valibot],
});

type TerrainScope = typeof tie extends Tie<infer Scope> ? Scope : never;

export const terrainField = vendorField<TerrainScope>(valibot);
`;export{e as default};