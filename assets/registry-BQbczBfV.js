var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const valibot = valibotVendor();

export const [tie, ReservationForm] = tieRegistry({
  wrap: 'frame',
  fields: {
    ...kitFields,
    frame: async () => (await import('./fields')).ReservationFrame,
    inline: async () => (await import('./fields')).ReservationFieldset,
    text: fieldKind('string', async () => (await import('./fields')).ReservationText),
    textarea: fieldKind('string', async () => (await import('./fields')).ReservationTextarea),
    number: fieldKind('number', async () => (await import('./fields')).ReservationParty),
    radio: fieldKind('string', async () => (await import('./fields')).ReservationRadio),
  },
  showErrors: 'submit',
  vendors: [valibot],
});
`;export{e as default};